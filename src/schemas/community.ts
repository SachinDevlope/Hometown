import { z } from 'zod';

export const createCommunitySchema = z.object({
  name: z.string().trim().min(3, 'Name must be at least 3 characters').max(80),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(1000),
  city: z.string().trim().min(2, 'City is required').max(80),
  village: z.string().trim().max(80).optional().or(z.literal('')),
  rules: z.string().trim().max(2000).optional().or(z.literal('')),
});

export type CreateCommunityInput = z.infer<typeof createCommunitySchema>;
