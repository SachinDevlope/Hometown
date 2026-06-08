'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { PostCard } from './post-card';
import { loadMorePostsAction } from '@/actions/posts';
import type { PostListItem } from '@/services/post';

export type FeedScope =
  | { type: 'global' }
  | { type: 'community'; communityId: string };

export function Feed({
  initialItems,
  initialCursor,
  viewerId,
  scope,
  isAdmin,
  moderatedCommunityIds,
  showCommunity = true,
  emptyMessage = 'No posts yet.',
}: {
  initialItems: PostListItem[];
  initialCursor: string | null;
  viewerId: string;
  scope: FeedScope;
  isAdmin: boolean;
  moderatedCommunityIds: string[];
  showCommunity?: boolean;
  emptyMessage?: string;
}) {
  const [items, setItems] = useState(initialItems);
  const [cursor, setCursor] = useState(initialCursor);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const moderated = new Set(moderatedCommunityIds);

  const loadMore = useCallback(async () => {
    if (loading || !cursor) return;
    setLoading(true);
    try {
      const page = await loadMorePostsAction(scope, cursor);
      setItems((prev) => [...prev, ...page.items]);
      setCursor(page.nextCursor);
    } finally {
      setLoading(false);
    }
  }, [loading, cursor, scope]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !cursor) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) void loadMore();
      },
      { rootMargin: '300px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [cursor, loadMore]);

  if (items.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          viewerId={viewerId}
          canModerate={isAdmin || moderated.has(post.community.id)}
          showCommunity={showCommunity}
        />
      ))}

      {cursor && (
        <div ref={sentinelRef} className="flex justify-center py-4">
          {loading && (
            <Loader2 className="size-5 animate-spin text-muted-foreground" />
          )}
        </div>
      )}
    </div>
  );
}
