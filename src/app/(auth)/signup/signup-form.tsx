'use client';

import { useActionState } from 'react';
import { registerAction } from '@/actions/auth';
import { initialActionState } from '@/actions/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SubmitButton } from '@/components/submit-button';

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="text-xs text-destructive">{messages[0]}</p>;
}

export function SignupForm() {
  const [state, formAction] = useActionState(registerAction, initialActionState);

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      )}
      <div className="space-y-2">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" autoComplete="name" required />
        <FieldError messages={state.fieldErrors?.name} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
        <FieldError messages={state.fieldErrors?.email} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
        />
        <FieldError messages={state.fieldErrors?.password} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="city">Current city</Label>
        <Input id="city" name="city" placeholder="e.g. Bangalore" required />
        <FieldError messages={state.fieldErrors?.city} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="hometown">Hometown (optional)</Label>
        <Input id="hometown" name="hometown" placeholder="e.g. Patna" />
        <FieldError messages={state.fieldErrors?.hometown} />
      </div>
      <SubmitButton className="w-full">Create account</SubmitButton>
    </form>
  );
}
