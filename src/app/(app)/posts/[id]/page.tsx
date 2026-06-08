import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Megaphone } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import { getPostById } from '@/services/post';
import { getCommentThread } from '@/services/comment';
import { canModerateCommunity } from '@/lib/auth/community-access';
import { UserAvatar } from '@/components/app/user-avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { LikeButton } from '@/components/features/post/like-button';
import { PostActions } from '@/components/features/post/post-actions';
import { CommentThread } from '@/components/features/comment/comment-thread';
import { formatRelativeTime } from '@/lib/utils';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const user = await requireUser();
  const post = await getPostById(id, user.id);
  return { title: post ? `${post.author.name}'s post` : 'Post' };
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const post = await getPostById(id, user.id);
  if (!post) notFound();

  const [comments, canModerate] = await Promise.all([
    getCommentThread(id),
    canModerateCommunity(user, post.community.id),
  ]);
  const isAuthor = post.author.id === user.id;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href="/feed"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to feed
      </Link>

      <article className="rounded-xl border bg-card p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <UserAvatar name={post.author.name} avatar={post.author.avatar} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 text-sm">
              <span className="font-semibold">{post.author.name}</span>
              <span className="text-muted-foreground">in</span>
              <Link
                href={`/communities/${post.community.slug}`}
                className="font-medium text-primary hover:underline"
              >
                {post.community.name}
              </Link>
              <span className="text-muted-foreground">·</span>
              <time className="text-xs text-muted-foreground">
                {formatRelativeTime(post.createdAt)}
              </time>
              {post.type === 'ANNOUNCEMENT' && (
                <Badge variant="accent" className="ml-1 gap-1">
                  <Megaphone className="size-3" />
                  Announcement
                </Badge>
              )}
            </div>
          </div>
          {(isAuthor || canModerate) && (
            <PostActions
              postId={post.id}
              isAuthor={isAuthor}
              canModerate={canModerate}
            />
          )}
        </div>

        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">
          {post.content}
        </p>

        {post.images.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {post.images.map((src) => (
              <div
                key={src}
                className="relative aspect-video overflow-hidden rounded-lg border"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, 320px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-3">
          <LikeButton
            postId={post.id}
            initialLiked={post.likedByMe}
            initialCount={post.likeCount}
          />
        </div>
      </article>

      <Separator />

      <CommentThread
        postId={post.id}
        comments={comments}
        viewerId={user.id}
        canModerate={canModerate}
      />
    </div>
  );
}
