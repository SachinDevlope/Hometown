'use client';

import { useActionState } from 'react';
import { createCommunityAction } from '@/actions/communities';
import { initialActionState } from '@/actions/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SubmitButton } from '@/components/submit-button';
import { Card, CardContent } from '@/components/ui/card';

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="text-xs text-destructive">{messages[0]}</p>;
}

export function CreateCommunityForm({ defaultCity }: { defaultCity: string }) {
  const [state, formAction] = useActionState(
    createCommunityAction,
    initialActionState,
  );

  return (
    <Card>
      <CardContent className="pt-6">
        <form action={formAction} className="space-y-4">
          {state.error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {state.error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="name">Community name</Label>
            <Input id="name" name="name" required />
            <FieldError messages={state.fieldErrors?.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" rows={4} required />
            <FieldError messages={state.fieldErrors?.description} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" defaultValue={defaultCity} required />
              <FieldError messages={state.fieldErrors?.city} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="village">Village / area (optional)</Label>
              <Input id="village" name="village" />
              <FieldError messages={state.fieldErrors?.village} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="rules">Community rules (optional)</Label>
            <Textarea id="rules" name="rules" rows={3} />
            <FieldError messages={state.fieldErrors?.rules} />
          </div>
          <SubmitButton>Submit for review</SubmitButton>
        </form>
      </CardContent>
    </Card>
  );
}
