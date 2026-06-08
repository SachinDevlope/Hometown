'use client';

import { useActionState, useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Pencil, Reply, Trash2 } from 'lucide-react';
import { UserAvatar } from '@/components/app/user-avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { SubmitButton } from '@/components/submit-button';
import { CommentForm } from './comment-form';
import {
  deleteCommentAction,
  updateCommentAction,
} from '@/actions/comments';
import { initialActionState } from '@/actions/types';
import { formatRelativeTime } from '@/lib/utils';
import type { CommentNode } from '@/services/comment';

export function CommentItem({
  node,
  postId,
  viewerId,
  canModerate,
}: {
  node: CommentNode;
  postId: string;
  viewerId: string;
  canModerate: boolean;
}) {
  const router = useRouter();
  const [replying, setReplying] = useState(false);
  const [editing, setEditing] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [editState, editAction] = useActionState(
    updateCommentAction,
    initialActionState,
  );

  const isAuthor = node.author.id === viewerId;

  useEffect(() => {
    if (editState.ok) {
      setEditing(false);
      router.refresh();
    }
  }, [editState.ok, router]);

  function handleDelete() {
    if (!confirm('Delete this comment?')) return;
    const fd = new FormData();
    fd.set('commentId', node.id);
    startTransition(() => deleteCommentAction(fd));
  }

  return (
    <div className="flex gap-3">
      <UserAvatar
        name={node.author.name}
        avatar={node.author.avatar}
        className="size-8"
      />
      <div className="min-w-0 flex-1">
        <div className="rounded-lg bg-muted/50 px-3 py-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold">{node.author.name}</span>
            <span className="text-muted-foreground">
              {formatRelativeTime(node.createdAt)}
            </span>
            {node.updatedAt.getTime() !== node.createdAt.getTime() && (
              <span className="text-muted-foreground">(edited)</span>
            )}
          </div>

          {editing ? (
            <form action={editAction} className="mt-2 space-y-2">
              <input type="hidden" name="commentId" value={node.id} />
              <Textarea name="content" rows={2} defaultValue={node.content} required />
              {(editState.error || editState.fieldErrors?.content) && (
                <p className="text-xs text-destructive">
                  {editState.error ?? editState.fieldErrors?.content?.[0]}
                </p>
              )}
              <div className="flex gap-2">
                <SubmitButton size="sm">Save</SubmitButton>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <p className="mt-1 whitespace-pre-line text-sm">{node.content}</p>
          )}
        </div>

        {!editing && (
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={() => setReplying((v) => !v)}
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-accent/40"
            >
              <Reply className="size-3" />
              Reply
            </button>
            {isAuthor && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-accent/40"
              >
                <Pencil className="size-3" />
                Edit
              </button>
            )}
            {(isAuthor || canModerate) && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={isPending}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-destructive hover:bg-accent/40 disabled:opacity-50"
              >
                <Trash2 className="size-3" />
                Delete
              </button>
            )}
          </div>
        )}

        {replying && (
          <div className="mt-2">
            <CommentForm
              postId={postId}
              parentId={node.id}
              autoFocus
              placeholder={`Reply to ${node.author.name}...`}
              onDone={() => setReplying(false)}
            />
          </div>
        )}

        {node.replies.length > 0 && (
          <div className="mt-3 space-y-3 border-l pl-3">
            {node.replies.map((child) => (
              <CommentItem
                key={child.id}
                node={child}
                postId={postId}
                viewerId={viewerId}
                canModerate={canModerate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
