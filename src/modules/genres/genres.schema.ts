import { z } from 'zod';

export const createGenreSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

export type CreateGenreDTO = z.infer<typeof createGenreSchema>;

export const updateGenreSchema = createGenreSchema.partial();

export type UpdateGenreDTO = z.infer<typeof updateGenreSchema>;
