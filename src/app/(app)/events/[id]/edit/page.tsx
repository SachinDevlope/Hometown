import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth/current-user';
import { prisma } from '@/lib/db';
import { canModerateCommunity } from '@/lib/auth/community-access';
import { EventForm } from '@/components/features/event/event-form';
import { toDateTimeLocal } from '@/lib/utils';

export const metadata: Metadata = { title: 'Edit event' };

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) notFound();

  const isOrganizer = event.organizerId === user.id;
  const canModerate = await canModerateCommunity(user, event.communityId);
  if (!isOrganizer && !canModerate) redirect(`/events/${id}`);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Edit event</h1>
      <EventForm
        mode="edit"
        defaults={{
          eventId: event.id,
          title: event.title,
          description: event.description,
          location: event.location,
          startDate: toDateTimeLocal(event.startDate),
          endDate: event.endDate ? toDateTimeLocal(event.endDate) : '',
          maxAttendees: event.maxAttendees,
        }}
      />
    </div>
  );
}
