import 'server-only';
import { prisma } from '@/lib/db';
import type { Prisma } from '@/generated/prisma';

export const POSTS_PAGE_SIZE = 10;

function postInclude(viewerId: string) {
  return {
    author: { select: { id: true, name: true, avatar: true } },
    community: { select: { id: true, slug: true, name: true } },
    _count: { select: { comments: true } },
    likes: { where: { userId: viewerId }, select: { id: true } },
  } satisfies Prisma.PostInclude;
}

type RawPost = Prisma.PostGetPayload<{ include: ReturnType<typeof postInclude> }>;

export interface PostListItem {
  id: string;
  content: string;
  images: string[];
  type: 'TEXT' | 'IMAGE' | 'ANNOUNCEMENT';
  isPinned: boolean;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
  createdAt: Date;
  updatedAt: Date;
  author: { id: string; name: string; avatar: string | null };
  community: { id: string; slug: string; name: string };
}

function mapPost(p: RawPost): PostListItem {
  return {
    id: p.id,
    content: p.content,
    images: p.images,
    type: p.type,
    isPinned: p.isPinned,
    likeCount: p.likeCount,
    commentCount: p._count.comments,
    likedByMe: p.likes.length > 0,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
    author: p.author,
    community: p.community,
  };
}

export interface FeedPage {
  items: PostListItem[];
  nextCursor: string | null;
}

async function paginate(
  where: Prisma.PostWhereInput,
  viewerId: string,
  cursor?: string,
): Promise<FeedPage> {
  const rows = await prisma.post.findMany({
    where,
    include: postInclude(viewerId),
    orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
    take: POSTS_PAGE_SIZE + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
  });

  const hasMore = rows.length > POSTS_PAGE_SIZE;
  const items = (hasMore ? rows.slice(0, POSTS_PAGE_SIZE) : rows).map(mapPost);
  return { items, nextCursor: hasMore ? items[items.length - 1].id : null };
}

/** Global feed: posts from all approved, active communities. */
export async function getGlobalFeed(
  viewerId: string,
  cursor?: string,
): Promise<FeedPage> {
  return paginate(
    { community: { approvalStatus: 'APPROVED', isActive: true } },
    viewerId,
    cursor,
  );
}

/** Feed scoped to a single community. */
export async function getCommunityFeed(
  communityId: string,
  viewerId: string,
  cursor?: string,
): Promise<FeedPage> {
  return paginate({ communityId }, viewerId, cursor);
}

export async function getPostById(id: string, viewerId: string) {
  const post = await prisma.post.findUnique({
    where: { id },
    include: postInclude(viewerId),
  });
  return post ? mapPost(post) : null;
}
