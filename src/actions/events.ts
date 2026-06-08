'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { Prisma } from '@/generated/prisma';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/auth/current-user';
import {
  canModerateCommunity,
  isApprovedMember,
} from '@/lib/auth/community-access';
import { logActivity, logAudit } from '@/lib/activity';
import { createNotification } from '@/lib/notifications';
import { createEventSchema, updateEventSchema } from '@/schemas/event';
import type { ActionState } from '@/actions/types';

function parseEventForm(formData: FormData) {
  return {
    title: formData.get('title'),
    description: formData.get('description'),
    location: formData.get('location'),
    startDate: formData.get('startDate'),
    endDate: formData.get('endDate') || null,
    maxAttendees: formData.get('maxAttendees') || null,
  };
}

export async function createEventAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = createEventSchema.safeParse({
    communityId: formData.get('communityId'),
    ...parseEventForm(formData),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const data = parsed.data;

  const community = await prisma.community.findUnique({
    where: { id: data.communityId },
    select: { id: true, slug: true, name: true, approvalStatus: true },
  });
  if (!community || community.approvalStatus !== 'APPROVED') {
    return { ok: false, error: 'Community not found.' };
  }
  if (!(await isApprovedMember(user.id, data.communityId))) {
    return { ok: false, error: 'Join this community to organize events.' };
  }

  const event = await prisma.event.create({
    data: {
      title: data.title,
      description: data.description,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
      maxAttendees: data.maxAttendees ?? null,
      communityId: data.communityId,
      organizerId: user.id,
      attendees: { create: { userId: user.id } },
    },
  });

  await logActivity({
    userId: user.id,
    action: 'EVENT_CREATED',
    entityType: 'EVENT',
    entityId: event.id,
    metadata: { communityId: data.communityId },
  });

  // Notify fellow community members.
  const members = await prisma.membership.findMany({
    where: {
      communityId: data.communityId,
      status: 'APPROVED',
      userId: { not: user.id },
    },
    select: { userId: true },
  });
  if (members.length > 0) {
    await prisma.notification.createMany({
      data: members.map((m) => ({
        recipientId: m.userId,
        type: 'EVENT_CREATED' as const,
        message: `New event in ${community.name}: ${data.title}`,
        link: `/events/${event.id}`,
      })),
    });
  }

  revalidatePath('/events');
  revalidatePath(`/communities/${community.slug}`);
  redirect(`/events/${event.id}`);
}

export async function updateEventAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = updateEventSchema.safeParse({
    eventId: formData.get('eventId'),
    ...parseEventForm(formData),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const data = parsed.data;

  const event = await prisma.event.findUnique({
    where: { id: data.eventId },
    select: { organizerId: true, communityId: true },
  });
  if (!event) return { ok: false, error: 'Event not found.' };

  const isOrganizer = event.organizerId === user.id;
  if (!isOrganizer && !(await canModerateCommunity(user, event.communityId))) {
    return { ok: false, error: 'You cannot edit this event.' };
  }

  await prisma.event.update({
    where: { id: data.eventId },
    data: {
      title: data.title,
      description: data.description,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
      maxAttendees: data.maxAttendees ?? null,
    },
  });

  revalidatePath('/events');
  revalidatePath(`/events/${data.eventId}`);
  return { ok: true };
}

export async function deleteEventAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const eventId = String(formData.get('eventId'));
  if (!eventId) return;

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    select: {
      organizerId: true,
      communityId: true,
      community: { select: { slug: true } },
    },
  });
  if (!event) return;

  const isOrganizer = event.organizerId === user.id;
  const canModerate = await canModerateCommunity(user, event.communityId);
  if (!isOrganizer && !canModerate) return;

  await prisma.event.delete({ where: { id: eventId } });

  if (!isOrganizer && canModerate) {
    await logAudit({
      adminId: user.id,
      action: 'EVENT_REMOVED',
      targetType: 'EVENT',
      targetId: eventId,
      metadata: { communityId: event.communityId },
    });
  }

  revalidatePath('/events');
  revalidatePath(`/communities/${event.community.slug}`);
  redirect('/events');
}

export async function joinEventAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const eventId = String(formData.get('eventId'));
  if (!eventId) return;

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    select: {
      id: true,
      title: true,
      organizerId: true,
      maxAttendees: true,
      _count: { select: { attendees: true } },
    },
  });
  if (!event) return;

  if (
    event.maxAttendees &&
    event.maxAttendees > 0 &&
    event._count.attendees >= event.maxAttendees
  ) {
    return; // event is full
  }

  try {
    await prisma.eventAttendee.create({ data: { eventId, userId: user.id } });
  } catch (error) {
    // Already attending (unique constraint) — idempotent.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      return;
    }
    throw error;
  }

  await logActivity({
    userId: user.id,
    action: 'EVENT_JOINED',
    entityType: 'EVENT',
    entityId: eventId,
  });
  if (event.organizerId !== user.id) {
    await createNotification({
      recipientId: event.organizerId,
      type: 'EVENT_JOIN',
      message: `${user.name} is attending ${event.title}`,
      link: `/events/${eventId}`,
    });
  }

  revalidatePath('/events');
  revalidatePath(`/events/${eventId}`);
}

export async function leaveEventAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const eventId = String(formData.get('eventId'));
  if (!eventId) return;

  await prisma.eventAttendee.deleteMany({
    where: { eventId, userId: user.id },
  });

  revalidatePath('/events');
  revalidatePath(`/events/${eventId}`);
}
