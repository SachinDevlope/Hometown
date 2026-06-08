'use client';

import { joinEventAction, leaveEventAction } from '@/actions/events';
import { SubmitButton } from '@/components/submit-button';
import { Button } from '@/components/ui/button';

export function AttendButton({
  eventId,
  attending,
  isFull,
  size = 'sm',
}: {
  eventId: string;
  attending: boolean;
  isFull: boolean;
  size?: 'sm' | 'default' | 'lg';
}) {
  if (attending) {
    return (
      <form action={leaveEventAction}>
        <input type="hidden" name="eventId" value={eventId} />
        <SubmitButton size={size} variant="outline">
          Attending ✓
        </SubmitButton>
      </form>
    );
  }

  if (isFull) {
    return (
      <Button size={size} variant="secondary" disabled>
        Event full
      </Button>
    );
  }

  return (
    <form action={joinEventAction}>
      <input type="hidden" name="eventId" value={eventId} />
      <SubmitButton size={size}>Join event</SubmitButton>
    </form>
  );
}
