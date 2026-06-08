import type { Metadata } from 'next';
import { requireUser } from '@/lib/auth/current-user';
import { getGlobalFeed } from '@/services/post';
import {
  getComposeCommunities,
  getModeratedCommunityIds,
} from '@/services/community';
import { Feed } from '@/components/features/post/feed';
import { CreatePostForm } from '@/components/features/post/create-post-form';

export const metadata: Metadata = { title: 'Feed' };

export default async function FeedPage() {
  const user = await requireUser();
  const isAdmin = user.role === 'ADMIN';

  const [page, compose, moderatedIds] = await Promise.all([
    getGlobalFeed(user.id),
    getComposeCommunities(user.id, isAdmin),
    getModeratedCommunityIds(user.id),
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Your feed</h1>
      <CreatePostForm communities={compose} />
      <Feed
        initialItems={page.items}
        initialCursor={page.nextCursor}
        viewerId={user.id}
        scope={{ type: 'global' }}
        isAdmin={isAdmin}
        moderatedCommunityIds={moderatedIds}
        emptyMessage="No posts yet. Join a community and start the conversation."
      />
    </div>
  );
}
