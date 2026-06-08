import { z } from 'zod';

export const createRuleSchema = z.object({
  communityId: z.string().min(1),
  title: z.string().trim().min(2, 'Title is required').max(120),
  description: z.string().trim().min(2, 'Description is required').max(1000),
});

export const updateRuleSchema = z.object({
  ruleId: z.string().min(1),
  title: z.string().trim().min(2, 'Title is required').max(120),
  description: z.string().trim().min(2, 'Description is required').max(1000),
});

export type CreateRuleInput = z.infer<typeof createRuleSchema>;
export type UpdateRuleInput = z.infer<typeof updateRuleSchema>;
