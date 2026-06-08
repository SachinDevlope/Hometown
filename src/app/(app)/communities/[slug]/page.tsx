import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MapPin, Users } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import { getCommunityBySlug, getMembership } from '@/services/community';
import { getCommunityFeed } from '@/services/post';
import { canModerateCommunity } from '@/lib/auth/community-access';
import { Badge } from '@/components/ui/badge';
import {
  JoinButton,
  LeaveButton,
} from '@/components/features/community/membership-buttons';
import { Feed } from '@/components/features/post/feed';
import { CreatePostForm } from '@/components/features/post/create-post-form';
import { RulesManager } from '@/components/features/community/rules-manager';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const community = await getCommunityBySlug(slug);
  return { title: community?.name ?? 'Community' };
}

export default async function CommunityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await requireUser();
  const { slug } = await params;

  const community = await getCommunityBySlug(slug);
  if (!community || community.approvalStatus !== 'APPROVED') {
    // Allow the creator to preview a pending community.
    if (!community || community.creatorId !== user.id) notFound();
  }

  const membership = await getMembership(user.id, community!.id);
  const isMember = membership?.status === 'APPROVED';
  const canModerate = await canModerateCommunity(user, community!.id);
  const isApproved = community!.approvalStatus === 'APPROVED';

  const feed = isApproved
    ? await getCommunityFeed(community!.id, user.id)
    : { items: [], nextCursor: null };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{community!.name}</h1>
              {community!.approvalStatus !== 'APPROVED' && (
                <Badge variant="secondary">Pending review</Badge>
              )}
              {community!.category && (
                <Badge variant="outline">{community!.category.name}</Badge>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="size-4" />
                {community!.village ? `${community!.village}, ` : ''}
                {community!.city}
              </span>
              <span className="flex items-center gap-1">
                <Users className="size-4" />
                {community!.memberCount} members
              </span>
            </div>
          </div>
          {isMember ? (
            <LeaveButton communityId={community!.id} />
          ) : (
            <JoinButton communityId={community!.id} />
          )}
        </div>
        <p className="mt-4 text-sm leading-relaxed">{community!.description}</p>
      </div>

      <RulesManager
        communityId={community!.id}
        rules={community!.rulesList.map((r) => ({
          id: r.id,
          title: r.title,
          description: r.description,
        }))}
        canModerate={canModerate}
      />

      {isApproved && (
        <div className="space-y-4">
          {isMember && (
            <CreatePostForm
              communities={[
                { id: community!.id, name: community!.name, canAnnounce: canModerate },
              ]}
            />
          )}
          <Feed
            initialItems={feed.items}
            initialCursor={feed.nextCursor}
            viewerId={user.id}
            scope={{ type: 'community', communityId: community!.id }}
            isAdmin={user.role === 'ADMIN'}
            moderatedCommunityIds={canModerate ? [community!.id] : []}
            showCommunity={false}
            emptyMessage={
              isMember
                ? 'No posts yet — be the first to share something.'
                : 'No posts yet. Join to start posting.'
            }
          />
        </div>
      )}
    </div>
  );
}
