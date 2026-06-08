'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createCommentAction } from '@/actions/comments';
import { initialActionState } from '@/actions/types';
import { Textarea } from '@/components/ui/textarea';
import { SubmitButton } from '@/components/submit-button';
import { Button } from '@/components/ui/button';

export function CommentForm({
  postId,
  parentId,
  onDone,
  placeholder = 'Write a comment...',
  autoFocus = false,
}: {
  postId: string;
  parentId?: string;
  onDone?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useActionState(
    createCommentAction,
    initialActionState,
  );

  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset();
      router.refresh();
      onDone?.();
    }
  }, [state.ok, router, onDone]);

  return (
    <form ref={formRef} action={formAction} className="space-y-2">
      <input type="hidden" name="postId" value={postId} />
      {parentId && <input type="hidden" name="parentId" value={parentId} />}
      <Textarea
        name="content"
        rows={2}
        placeholder={placeholder}
        autoFocus={autoFocus}
        required
      />
      {(state.error || state.fieldErrors?.content) && (
        <p className="text-xs text-destructive">
          {state.error ?? state.fieldErrors?.content?.[0]}
        </p>
      )}
      <div className="flex gap-2">
        <SubmitButton size="sm">{parentId ? 'Reply' : 'Comment'}</SubmitButton>
        {onDone && (
          <Button type="button" size="sm" variant="ghost" onClick={onDone}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
