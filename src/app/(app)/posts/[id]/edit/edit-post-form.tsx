'use client';

import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { updatePostAction } from '@/actions/posts';
import { initialActionState } from '@/actions/types';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { SubmitButton } from '@/components/submit-button';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function EditPostForm({
  postId,
  defaultContent,
  defaultType,
  defaultImage,
}: {
  postId: string;
  defaultContent: string;
  defaultType: 'TEXT' | 'IMAGE' | 'ANNOUNCEMENT';
  defaultImage: string;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState(
    updatePostAction,
    initialActionState,
  );

  useEffect(() => {
    if (state.ok) router.push(`/posts/${postId}`);
  }, [state.ok, postId, router]);

  return (
    <Card>
      <CardContent className="pt-6">
        <form action={formAction} className="space-y-3">
          {state.error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {state.error}
            </p>
          )}
          <input type="hidden" name="postId" value={postId} />
          <input type="hidden" name="type" value={defaultType} />

          <Textarea
            name="content"
            rows={5}
            defaultValue={defaultContent}
            required
          />
          {state.fieldErrors?.content && (
            <p className="text-xs text-destructive">
              {state.fieldErrors.content[0]}
            </p>
          )}

          <Input
            type="url"
            name="images"
            defaultValue={defaultImage}
            placeholder="Image URL (optional)"
          />

          <div className="flex gap-2">
            <SubmitButton size="sm">Save changes</SubmitButton>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => router.push(`/posts/${postId}`)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
