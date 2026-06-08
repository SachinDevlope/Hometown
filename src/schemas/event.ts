import { z } from 'zod';

const baseEventShape = {
  communityId: z.string().min(1, 'A community is required'),
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(120),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(3000),
  location: z.string().trim().min(2, 'Location is required').max(200),
  startDate: z.coerce.date({ invalid_type_error: 'Enter a valid start date' }),
  endDate: z.coerce.date().optional().nullable(),
  maxAttendees: z.coerce
    .number()
    .int()
    .min(0)
    .max(1_000_000)
    .optional()
    .nullable(),
};

export const createEventSchema = z
  .object(baseEventShape)
  .refine((d) => !d.endDate || d.endDate >= d.startDate, {
    message: 'End date must be after the start date',
    path: ['endDate'],
  });

export const updateEventSchema = z
  .object({ eventId: z.string().min(1), ...baseEventShape })
  .omit({ communityId: true })
  .refine((d) => !d.endDate || d.endDate >= d.startDate, {
    message: 'End date must be after the start date',
    path: ['endDate'],
  });

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
