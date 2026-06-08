'use client';

import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createEventAction, updateEventAction } from '@/actions/events';
import { initialActionState } from '@/actions/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SubmitButton } from '@/components/submit-button';
import { Card, CardContent } from '@/components/ui/card';

export interface EventFormCommunity {
  id: string;
  name: string;
}

export interface EventFormDefaults {
  eventId?: string;
  title?: string;
  description?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  maxAttendees?: number | null;
}

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="text-xs text-destructive">{messages[0]}</p>;
}

export function EventForm({
  mode,
  communities,
  defaults = {},
}: {
  mode: 'create' | 'edit';
  communities?: EventFormCommunity[];
  defaults?: EventFormDefaults;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState(
    mode === 'create' ? createEventAction : updateEventAction,
    initialActionState,
  );

  useEffect(() => {
    if (state.ok && mode === 'edit' && defaults.eventId) {
      router.push(`/events/${defaults.eventId}`);
    }
  }, [state.ok, mode, defaults.eventId, router]);

  return (
    <Card>
      <CardContent className="pt-6">
        <form action={formAction} className="space-y-4">
          {state.error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {state.error}
            </p>
          )}

          {mode === 'edit' && (
            <input type="hidden" name="eventId" value={defaults.eventId} />
          )}

          {mode === 'create' && communities && (
            <div className="space-y-2">
              <Label htmlFor="communityId">Community</Label>
              <select
                id="communityId"
                name="communityId"
                required
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {communities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <FieldError messages={state.fieldErrors?.communityId} />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" defaultValue={defaults.title} required />
            <FieldError messages={state.fieldErrors?.title} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              rows={4}
              defaultValue={defaults.description}
              required
            />
            <FieldError messages={state.fieldErrors?.description} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              defaultValue={defaults.location}
              required
            />
            <FieldError messages={state.fieldErrors?.location} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startDate">Starts</Label>
              <Input
                id="startDate"
                name="startDate"
                type="datetime-local"
                defaultValue={defaults.startDate}
                required
              />
              <FieldError messages={state.fieldErrors?.startDate} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">Ends (optional)</Label>
              <Input
                id="endDate"
                name="endDate"
                type="datetime-local"
                defaultValue={defaults.endDate}
              />
              <FieldError messages={state.fieldErrors?.endDate} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="maxAttendees">Max attendees (0 = unlimited)</Label>
            <Input
              id="maxAttendees"
              name="maxAttendees"
              type="number"
              min={0}
              defaultValue={defaults.maxAttendees ?? ''}
            />
            <FieldError messages={state.fieldErrors?.maxAttendees} />
          </div>

          <SubmitButton>
            {mode === 'create' ? 'Create event' : 'Save changes'}
          </SubmitButton>
        </form>
      </CardContent>
    </Card>
  );
}
