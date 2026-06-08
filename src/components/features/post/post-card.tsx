import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Megaphone } from 'lucide-react';
import { UserAvatar } from '@/components/app/user-avatar';
import { Badge } from '@/components/ui/badge';
import { LikeButton } from './like-button';
import { PostActions } from './post-actions';
import { formatRelativeTime } from '@/lib/utils';
import type { PostListItem } from '@/services/post';

export function PostCard({
  post,
  viewerId,
  canModerate,
  showCommunity = true,
}: {
  post: PostListItem;
  viewerId: string;
  canModerate: boolean;
  showCommunity?: boolean;
}) {
  const isAuthor = post.author.id === viewerId;

  return (
    <article className="rounded-xl border bg-card p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <UserAvatar name={post.author.name} avatar={post.author.avatar} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
            <span className="font-semibold">{post.author.name}</span>
            {showCommunity && (
              <>
                <span className="text-muted-foreground">in</span>
                <Link
                  href={`/communities/${post.community.slug}`}
                  className="font-medium text-primary hover:underline"
                >
                  {post.community.name}
                </Link>
              </>
            )}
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

          <Link href={`/posts/${post.id}`} className="mt-2 block">
            <p className="whitespace-pre-line text-sm leading-relaxed">
              {post.content}
            </p>
          </Link>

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

          <div className="mt-3 flex items-center gap-1">
            <LikeButton
              postId={post.id}
              initialLiked={post.likedByMe}
              initialCount={post.likeCount}
            />
            <Link
              href={`/posts/${post.id}`}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-accent/40"
            >
              <MessageCircle className="size-4" />
              <span className="tabular-nums">{post.commentCount}</span>
            </Link>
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
    </article>
  );
}
