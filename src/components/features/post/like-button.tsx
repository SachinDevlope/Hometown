'use client';

import { useState, useTransition } from 'react';
import { Heart } from 'lucide-react';
import { toggleLikeAction } from '@/actions/posts';
import { cn } from '@/lib/utils';

export function LikeButton({
  postId,
  initialLiked,
  initialCount,
}: {
  postId: string;
  initialLiked: boolean;
  initialCount: number;
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    // Optimistic update.
    const nextLiked = !liked;
    setLiked(nextLiked);
    setCount((c) => c + (nextLiked ? 1 : -1));

    startTransition(async () => {
      try {
        const result = await toggleLikeAction(postId);
        setLiked(result.liked);
        setCount(result.likeCount);
      } catch {
        // Roll back on failure.
        setLiked(liked);
        setCount(count);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      aria-pressed={liked}
      aria-label={liked ? 'Unlike post' : 'Like post'}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm transition-colors hover:bg-accent/40 disabled:opacity-60',
        liked ? 'text-destructive' : 'text-muted-foreground',
      )}
    >
      <Heart className={cn('size-4', liked && 'fill-current')} />
      <span className="tabular-nums">{count}</span>
    </button>
  );
}
