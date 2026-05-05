import { z } from 'zod';

export const createMovieSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  description: z.string().max(200, 'Description must be at most 200 characters'),
  releaseDate: z.coerce.date(),
  budget: z.number().min(0, 'Budget must be a positive number'),
  rating: z.number().min(0, 'Rating must be at least 0').max(10, 'Rating must be at most 10'),
  coverImage: z.string().url('Invalid URL format'),
  genreIds: z.array(z.string().uuid()).min(1, 'At least one genre is required'),
});

export type CreateMovieDTO = z.infer<typeof createMovieSchema>;

export const updateMovieSchema = createMovieSchema.partial();

export type UpdateMovieDTO = z.infer<typeof updateMovieSchema>;
