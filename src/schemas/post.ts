import { z } from 'zod';

export const postTypeEnum = z.enum(['TEXT', 'IMAGE', 'ANNOUNCEMENT']);

export const createPostSchema = z.object({
  communityId: z.string().min(1, 'A community is required'),
  content: z
    .string()
    .trim()
    .min(1, 'Post content cannot be empty')
    .max(5000, 'Post is too long'),
  type: postTypeEnum.default('TEXT'),
  images: z.array(z.string().url()).max(8).default([]),
});

export const updatePostSchema = z.object({
  postId: z.string().min(1),
  content: z.string().trim().min(1, 'Post content cannot be empty').max(5000),
  type: postTypeEnum.default('TEXT'),
  images: z.array(z.string().url()).max(8).default([]),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
