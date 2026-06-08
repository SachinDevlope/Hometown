'use client';

import { useTransition } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { deleteEventAction } from '@/actions/events';

export function DeleteEventButton({ eventId }: { eventId: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm('Delete this event? This cannot be undone.')) return;
    const fd = new FormData();
    fd.set('eventId', eventId);
    startTransition(() => deleteEventAction(fd));
  }

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={isPending}
    >
      <Trash2 className="size-4" />
      Delete
    </Button>
  );
}
