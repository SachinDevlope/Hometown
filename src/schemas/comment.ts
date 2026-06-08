import { z } from 'zod';

export const createCommentSchema = z.object({
  postId: z.string().min(1),
  parentId: z.string().min(1).optional().nullable(),
  content: z
    .string()
    .trim()
    .min(1, 'Comment cannot be empty')
    .max(2000, 'Comment is too long'),
});

export const updateCommentSchema = z.object({
  commentId: z.string().min(1),
  content: z.string().trim().min(1, 'Comment cannot be empty').max(2000),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
