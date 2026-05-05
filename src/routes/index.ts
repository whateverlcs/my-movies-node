import { Router } from 'express';
import { userRoutes } from '../modules/users/users.routes';
import { genreRoutes } from '../modules/genres/genres.routes';
import { movieRoutes } from '../modules/movies/movies.routes';
import { authRoutes } from '../modules/auth/auth.routes';

export const routes = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: API Healthcheck
 *     description: Returns the status of the API
 *     responses:
 *       200:
 *         description: API is running
 */
routes.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

routes.use('/auth', authRoutes);
routes.use('/users', userRoutes);
routes.use('/genres', genreRoutes);
routes.use('/movies', movieRoutes);
