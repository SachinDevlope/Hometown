'use server';

import { revalidatePath } from 'next/cache';
import { Prisma } from '@/generated/prisma';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/auth/current-user';
import { canModerateCommunity, isApprovedMember } from '@/lib/auth/community-access';
import { logActivity, logAudit } from '@/lib/activity';
import { createNotification } from '@/lib/notifications';
import { createPostSchema, updatePostSchema } from '@/schemas/post';
import { getCommunityFeed, getGlobalFeed, type FeedPage } from '@/services/post';
import type { ActionState } from '@/actions/types';

/** Cursor-paginated loader used by the infinite-scroll feed. */
export async function loadMorePostsAction(
  scope: { type: 'global' } | { type: 'community'; communityId: string },
  cursor: string,
): Promise<FeedPage> {
  const user = await requireUser();
  if (scope.type === 'community') {
    return getCommunityFeed(scope.communityId, user.id, cursor);
  }
  return getGlobalFeed(user.id, cursor);
}

export async function createPostAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = createPostSchema.safeParse({
    communityId: formData.get('communityId'),
    content: formData.get('content'),
    type: formData.get('type') || 'TEXT',
    images: formData.getAll('images').filter(Boolean),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const { communityId, content, type, images } = parsed.data;

  const community = await prisma.community.findUnique({
    where: { id: communityId },
    select: { id: true, slug: true, approvalStatus: true },
  });
  if (!community || community.approvalStatus !== 'APPROVED') {
    return { ok: false, error: 'Community not found.' };
  }

  // Only ANNOUNCEMENT requires moderator rights; regular posts need membership.
  const canModerate = await canModerateCommunity(user, communityId);
  if (type === 'ANNOUNCEMENT' && !canModerate) {
    return { ok: false, error: 'Only moderators can post announcements.' };
  }
  if (!canModerate && !(await isApprovedMember(user.id, communityId))) {
    return { ok: false, error: 'Join this community to post.' };
  }

  const post = await prisma.post.create({
    data: { content, type, images, authorId: user.id, communityId },
  });

  await logActivity({
    userId: user.id,
    action: 'POST_CREATED',
    entityType: 'POST',
    entityId: post.id,
    metadata: { communityId },
  });

  revalidatePath('/feed');
  revalidatePath(`/communities/${community.slug}`);
  return { ok: true };
}

export async function updatePostAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = updatePostSchema.safeParse({
    postId: formData.get('postId'),
    content: formData.get('content'),
    type: formData.get('type') || 'TEXT',
    images: formData.getAll('images').filter(Boolean),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const { postId, content, type, images } = parsed.data;

  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { community: { select: { slug: true } } },
  });
  if (!post) return { ok: false, error: 'Post not found.' };

  const isAuthor = post.authorId === user.id;
  if (!isAuthor && !(await canModerateCommunity(user, post.communityId))) {
    return { ok: false, error: 'You cannot edit this post.' };
  }

  await prisma.post.update({
    where: { id: postId },
    data: { content, type, images },
  });

  revalidatePath('/feed');
  revalidatePath(`/posts/${postId}`);
  revalidatePath(`/communities/${post.community.slug}`);
  return { ok: true };
}

export async function deletePostAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const postId = String(formData.get('postId'));
  if (!postId) return;

  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { community: { select: { slug: true } } },
  });
  if (!post) return;

  const isAuthor = post.authorId === user.id;
  const canModerate = await canModerateCommunity(user, post.communityId);
  if (!isAuthor && !canModerate) return;

  await prisma.post.delete({ where: { id: postId } });

  // Moderator/admin removing someone else's content is an audited action.
  if (!isAuthor && canModerate) {
    await logAudit({
      adminId: user.id,
      action: 'POST_REMOVED',
      targetType: 'POST',
      targetId: postId,
      metadata: { communityId: post.communityId, authorId: post.authorId },
    });
  }

  revalidatePath('/feed');
  revalidatePath(`/communities/${post.community.slug}`);
}

export interface ToggleLikeResult {
  liked: boolean;
  likeCount: number;
}

export async function toggleLikeAction(
  postId: string,
): Promise<ToggleLikeResult> {
  const user = await requireUser();

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true, authorId: true },
  });
  if (!post) throw new Error('Post not found');

  const existing = await prisma.postLike.findUnique({
    where: { postId_userId: { postId, userId: user.id } },
  });

  if (existing) {
    const [, updated] = await prisma.$transaction([
      prisma.postLike.delete({
        where: { postId_userId: { postId, userId: user.id } },
      }),
      prisma.post.update({
        where: { id: postId },
        data: { likeCount: { decrement: 1 } },
        select: { likeCount: true },
      }),
    ]);
    revalidatePath('/feed');
    return { liked: false, likeCount: updated.likeCount };
  }

  try {
    const [, updated] = await prisma.$transaction([
      prisma.postLike.create({ data: { postId, userId: user.id } }),
      prisma.post.update({
        where: { id: postId },
        data: { likeCount: { increment: 1 } },
        select: { likeCount: true },
      }),
    ]);

    await logActivity({
      userId: user.id,
      action: 'POST_LIKED',
      entityType: 'POST',
      entityId: postId,
    });
    if (post.authorId !== user.id) {
      await createNotification({
        recipientId: post.authorId,
        type: 'POST_LIKE',
        message: `${user.name} liked your post`,
        link: `/posts/${postId}`,
      });
    }

    revalidatePath('/feed');
    return { liked: true, likeCount: updated.likeCount };
  } catch (error) {
    // Unique-constraint race: like already exists — return current state.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      const current = await prisma.post.findUnique({
        where: { id: postId },
        select: { likeCount: true },
      });
      return { liked: true, likeCount: current?.likeCount ?? 0 };
    }
    throw error;
  }
}
