'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createPostAction } from '@/actions/posts';
import { initialActionState } from '@/actions/types';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { SubmitButton } from '@/components/submit-button';
import { Card, CardContent } from '@/components/ui/card';

export interface ComposeCommunity {
  id: string;
  name: string;
  canAnnounce: boolean;
}

export function CreatePostForm({
  communities,
}: {
  communities: ComposeCommunity[];
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useActionState(
    createPostAction,
    initialActionState,
  );
  const [communityId, setCommunityId] = useState(communities[0]?.id ?? '');
  const [imageUrl, setImageUrl] = useState('');
  const [announce, setAnnounce] = useState(false);

  const selected = communities.find((c) => c.id === communityId);
  const type = announce ? 'ANNOUNCEMENT' : imageUrl ? 'IMAGE' : 'TEXT';

  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset();
      setImageUrl('');
      setAnnounce(false);
      router.refresh();
    }
  }, [state.ok, router]);

  if (communities.length === 0) {
    return (
      <Card>
        <CardContent className="py-6 text-center text-sm text-muted-foreground">
          Join a community to start posting.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form ref={formRef} action={formAction} className="space-y-3">
          {state.error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {state.error}
            </p>
          )}

          {communities.length > 1 && (
            <select
              name="communityId"
              value={communityId}
              onChange={(e) => setCommunityId(e.target.value)}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              {communities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
          {communities.length === 1 && (
            <input type="hidden" name="communityId" value={communityId} />
          )}

          <input type="hidden" name="type" value={type} />
          {imageUrl && <input type="hidden" name="images" value={imageUrl} />}

          <Textarea
            name="content"
            rows={3}
            placeholder="Share something with your community..."
            required
          />
          {state.fieldErrors?.content && (
            <p className="text-xs text-destructive">
              {state.fieldErrors.content[0]}
            </p>
          )}

          <Input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Image URL (optional)"
          />

          <div className="flex items-center justify-between">
            {selected?.canAnnounce ? (
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={announce}
                  onChange={(e) => setAnnounce(e.target.checked)}
                  className="size-4 rounded border-input"
                />
                Post as announcement
              </label>
            ) : (
              <span />
            )}
            <SubmitButton size="sm">Post</SubmitButton>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
