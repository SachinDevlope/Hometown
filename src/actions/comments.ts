'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/auth/current-user';
import { canModerateCommunity } from '@/lib/auth/community-access';
import { logActivity, logAudit } from '@/lib/activity';
import { createNotification } from '@/lib/notifications';
import { createCommentSchema, updateCommentSchema } from '@/schemas/comment';
import type { ActionState } from '@/actions/types';

export async function createCommentAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = createCommentSchema.safeParse({
    postId: formData.get('postId'),
    parentId: formData.get('parentId') || null,
    content: formData.get('content'),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const { postId, parentId, content } = parsed.data;

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true, authorId: true },
  });
  if (!post) return { ok: false, error: 'Post not found.' };

  // A reply must point to a comment on the same post.
  let parentAuthorId: string | null = null;
  if (parentId) {
    const parent = await prisma.comment.findUnique({
      where: { id: parentId },
      select: { postId: true, userId: true },
    });
    if (!parent || parent.postId !== postId) {
      return { ok: false, error: 'Invalid reply target.' };
    }
    parentAuthorId = parent.userId;
  }

  const comment = await prisma.comment.create({
    data: { postId, parentId: parentId ?? null, content, userId: user.id },
  });

  await logActivity({
    userId: user.id,
    action: parentId ? 'COMMENT_REPLIED' : 'COMMENT_CREATED',
    entityType: 'COMMENT',
    entityId: comment.id,
    metadata: { postId },
  });

  // Notify the post author about a new comment.
  if (post.authorId !== user.id) {
    await createNotification({
      recipientId: post.authorId,
      type: 'POST_COMMENT',
      message: `${user.name} commented on your post`,
      link: `/posts/${postId}`,
    });
  }
  // Notify the parent comment's author about the reply (avoid duplicates).
  if (
    parentAuthorId &&
    parentAuthorId !== user.id &&
    parentAuthorId !== post.authorId
  ) {
    await createNotification({
      recipientId: parentAuthorId,
      type: 'COMMENT_REPLY',
      message: `${user.name} replied to your comment`,
      link: `/posts/${postId}`,
    });
  }

  revalidatePath(`/posts/${postId}`);
  return { ok: true };
}

export async function updateCommentAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = updateCommentSchema.safeParse({
    commentId: formData.get('commentId'),
    content: formData.get('content'),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const { commentId, content } = parsed.data;

  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { userId: true, postId: true },
  });
  if (!comment) return { ok: false, error: 'Comment not found.' };
  if (comment.userId !== user.id) {
    return { ok: false, error: 'You cannot edit this comment.' };
  }

  await prisma.comment.update({ where: { id: commentId }, data: { content } });
  revalidatePath(`/posts/${comment.postId}`);
  return { ok: true };
}

export async function deleteCommentAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const commentId = String(formData.get('commentId'));
  if (!commentId) return;

  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: {
      userId: true,
      postId: true,
      post: { select: { communityId: true } },
    },
  });
  if (!comment) return;

  const isAuthor = comment.userId === user.id;
  const canModerate = await canModerateCommunity(user, comment.post.communityId);
  if (!isAuthor && !canModerate) return;

  await prisma.comment.delete({ where: { id: commentId } });

  if (!isAuthor && canModerate) {
    await logAudit({
      adminId: user.id,
      action: 'COMMENT_REMOVED',
      targetType: 'COMMENT',
      targetId: commentId,
      metadata: { postId: comment.postId, authorId: comment.userId },
    });
  }

  revalidatePath(`/posts/${comment.postId}`);
}
