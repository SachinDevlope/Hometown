import Link from 'next/link';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AttendButton } from './attend-buttons';
import { formatDateTime } from '@/lib/utils';
import type { EventListItem } from '@/services/event';

export function EventCard({
  event,
  showCommunity = true,
  past = false,
}: {
  event: EventListItem;
  showCommunity?: boolean;
  past?: boolean;
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-1">
            <Link href={`/events/${event.id}`} className="hover:underline">
              {event.title}
            </Link>
          </CardTitle>
          {event.attendingByMe && <Badge variant="accent">Going</Badge>}
        </div>
        {showCommunity && (
          <Link
            href={`/communities/${event.community.slug}`}
            className="text-xs font-medium text-primary hover:underline"
          >
            {event.community.name}
          </Link>
        )}
      </CardHeader>
      <CardContent className="flex-1 space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <CalendarDays className="size-4" />
          {formatDateTime(event.startDate)}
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
        {!past && (
          <div className="pt-2">
            <AttendButton
              eventId={event.id}
              attending={event.attendingByMe}
              isFull={event.isFull}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
