import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, MapPin, Users, Pencil } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import { getEventById } from '@/services/event';
import { canModerateCommunity } from '@/lib/auth/community-access';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { UserAvatar } from '@/components/app/user-avatar';
import { AttendButton } from '@/components/features/event/attend-buttons';
import { DeleteEventButton } from './delete-event-button';
import { formatDateTime } from '@/lib/utils';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const user = await requireUser();
  const event = await getEventById(id, user.id);
  return { title: event?.title ?? 'Event' };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const event = await getEventById(id, user.id);
  if (!event) notFound();

  const isOrganizer = event.organizer.id === user.id;
  const canModerate = await canModerateCommunity(user, event.community.id);
  const canManage = isOrganizer || canModerate;
  const isPast = event.startDate.getTime() < Date.now();

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href="/events"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to events
      </Link>

      <div className="rounded-xl border bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{event.title}</h1>
            <Link
              href={`/communities/${event.community.slug}`}
              className="text-sm font-medium text-primary hover:underline"
            >
              {event.community.name}
            </Link>
          </div>
          {canManage && (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/events/${event.id}/edit`}>
                  <Pencil className="size-4" />
                  Edit
                </Link>
              </Button>
              <DeleteEventButton eventId={event.id} />
            </div>
          )}
        </div>

        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <CalendarDays className="size-4" />
            {formatDateTime(event.startDate)}
            {event.endDate ? ` — ${formatDateTime(event.endDate)}` : ''}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4" />
            {event.location}
          </p>
          <p className="flex items-center gap-2">
            <Users className="size-4" />
            {event.attendeeCount}
            {event.maxAttendees ? ` / ${event.maxAttendees}` : ''} attending
          </p>
        </div>

        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed">
          {event.description}
        </p>

        <Separator className="my-4" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <UserAvatar
              name={event.organizer.name}
              avatar={event.organizer.avatar}
              className="size-7"
            />
            Organized by {event.organizer.name}
          </div>
          {!isPast && (
            <AttendButton
              eventId={event.id}
              attending={event.attendingByMe}
              isFull={event.isFull}
              size="default"
            />
          )}
        </div>
      </div>
    </div>
  );
}
