'use client';

import Link from 'next/link';
import { useTransition } from 'react';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { deletePostAction } from '@/actions/posts';

export function PostActions({
  postId,
  isAuthor,
  canModerate,
}: {
  postId: string;
  isAuthor: boolean;
  canModerate: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    const fd = new FormData();
    fd.set('postId', postId);
    startTransition(() => deletePostAction(fd));
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Post options"
        className="rounded-md p-1 text-muted-foreground hover:bg-accent/40"
      >
        <MoreHorizontal className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {isAuthor && (
          <DropdownMenuItem asChild>
            <Link href={`/posts/${postId}/edit`}>
              <Pencil className="size-4" />
              Edit
            </Link>
          </DropdownMenuItem>
        )}
        {(isAuthor || canModerate) && (
          <>
            {isAuthor && <DropdownMenuSeparator />}
            <DropdownMenuItem
              disabled={isPending}
              onSelect={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="size-4" />
              {canModerate && !isAuthor ? 'Remove (moderate)' : 'Delete'}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
