import 'server-only';
import { prisma } from '@/lib/db';
import type { Prisma } from '@/generated/prisma';

function eventInclude(viewerId: string) {
  return {
    community: { select: { id: true, slug: true, name: true } },
    organizer: { select: { id: true, name: true, avatar: true } },
    _count: { select: { attendees: true } },
    attendees: { where: { userId: viewerId }, select: { id: true } },
  } satisfies Prisma.EventInclude;
}

type RawEvent = Prisma.EventGetPayload<{ include: ReturnType<typeof eventInclude> }>;

export interface EventListItem {
  id: string;
  title: string;
  description: string;
  location: string;
  bannerImage: string | null;
  startDate: Date;
  endDate: Date | null;
  maxAttendees: number | null;
  attendeeCount: number;
  attendingByMe: boolean;
  isFull: boolean;
  community: { id: string; slug: string; name: string };
  organizer: { id: string; name: string; avatar: string | null };
}

function mapEvent(e: RawEvent): EventListItem {
  const attendeeCount = e._count.attendees;
  return {
    id: e.id,
    title: e.title,
    description: e.description,
    location: e.location,
    bannerImage: e.bannerImage,
    startDate: e.startDate,
    endDate: e.endDate,
    maxAttendees: e.maxAttendees,
    attendeeCount,
    attendingByMe: e.attendees.length > 0,
    isFull: !!e.maxAttendees && e.maxAttendees > 0 && attendeeCount >= e.maxAttendees,
    community: e.community,
    organizer: e.organizer,
  };
}

export async function getEventById(id: string, viewerId: string) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: eventInclude(viewerId),
  });
  return event ? mapEvent(event) : null;
}

/** Upcoming events from communities the viewer belongs to. */
export async function getUpcomingEventsForUser(
  viewerId: string,
  limit = 5,
): Promise<EventListItem[]> {
  const rows = await prisma.event.findMany({
    where: {
      startDate: { gte: new Date() },
      community: {
        approvalStatus: 'APPROVED',
        isActive: true,
        memberships: { some: { userId: viewerId, status: 'APPROVED' } },
      },
    },
    include: eventInclude(viewerId),
    orderBy: { startDate: 'asc' },
    take: limit,
  });
  return rows.map(mapEvent);
}

export async function getEventsForUser(viewerId: string): Promise<{
  upcoming: EventListItem[];
  past: EventListItem[];
}> {
  const now = new Date();
  const baseWhere: Prisma.EventWhereInput = {
    community: {
      approvalStatus: 'APPROVED',
      isActive: true,
      memberships: { some: { userId: viewerId, status: 'APPROVED' } },
    },
  };

  const [upcoming, past] = await Promise.all([
    prisma.event.findMany({
      where: { ...baseWhere, startDate: { gte: now } },
      include: eventInclude(viewerId),
      orderBy: { startDate: 'asc' },
    }),
    prisma.event.findMany({
      where: { ...baseWhere, startDate: { lt: now } },
      include: eventInclude(viewerId),
      orderBy: { startDate: 'desc' },
      take: 20,
    }),
  ]);

  return { upcoming: upcoming.map(mapEvent), past: past.map(mapEvent) };
}

export async function getCommunityEvents(
  communityId: string,
  viewerId: string,
): Promise<EventListItem[]> {
  const rows = await prisma.event.findMany({
    where: { communityId, startDate: { gte: new Date() } },
    include: eventInclude(viewerId),
    orderBy: { startDate: 'asc' },
  });
  return rows.map(mapEvent);
}
