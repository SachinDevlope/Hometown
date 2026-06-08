import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getUpcomingEventsForUser } from '@/services/event';
import { formatDateTime } from '@/lib/utils';

export async function UpcomingEvents({ userId }: { userId: string }) {
  const events = await getUpcomingEventsForUser(userId, 5);
  if (events.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <CalendarDays className="size-4" />
          Upcoming events
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {events.map((e) => (
          <Link
            key={e.id}
            href={`/events/${e.id}`}
            className="flex items-center justify-between rounded-md border px-3 py-2 text-sm hover:bg-accent/30"
          >
            <span className="font-medium">{e.title}</span>
            <span className="text-xs text-muted-foreground">
              {formatDateTime(e.startDate)}
            </span>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
