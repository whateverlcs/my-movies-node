import { Router } from 'express';
import { MoviesController } from './movies.controller';
import { authMiddleware } from '../../middlewares/authMiddleware';

export const movieRoutes = Router();
const moviesController = new MoviesController();

/**
 * @swagger
 * components:
 *   schemas:
 *     Movie:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the movie
 *         title:
 *           type: string
 *           description: The title of the movie
 *         description:
 *           type: string
 *           description: The description of the movie
 *         releaseDate:
 *          type: string
 *          format: date
 *          description: The release date of the movie
 *         budget:
 *          type: number
 *          description: The budget of the movie
 *         rating:
 *          type: number
 *          description: The rating of the movie
 *         coverImage:
 *          type: string
 *          description: The URL of the movie's cover image
 *         genreIds:
 *           type: array
 *           items:
 *             type: string
 *           description: The IDs of the genres the movie belongs to
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation date
 */

/**
 * @swagger
 * /movies:
 *   post:
 *     summary: Create a new movie (Requires Auth)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Movie'
 *     responses:
 *       201:
 *         description: The created movie.
 *       400:
 *         description: Validation error.
 *       401:
 *         description: Unauthorized
 *       409:
 *         description: Movie already exists.
 */
movieRoutes.post('/', authMiddleware, moviesController.create);

/**
 * @swagger
 * /movies/{id}:
 *   get:
 *     summary: Get a movie by id (Requires Auth)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The movie id
 *     responses:
 *       200:
 *         description: The movie with the specified id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Movie'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Movie not found
 */
movieRoutes.get('/:id([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})', authMiddleware, moviesController.getById);

/**
 * @swagger
 * /movies/title/{title}:
 *   get:
 *     summary: Get a movie by title (Requires Auth)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: title
 *         required: true
 *         schema:
 *           type: string
 *         description: The movie title
 *     responses:
 *       200:
 *         description: The movie with the specified title
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Movie'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Movie not found
 */
movieRoutes.get('/title/:title', authMiddleware, moviesController.getByTitle);

/**
 * @swagger
 * /movies:
 *   get:
 *     summary: Returns the list of all movies (Requires Auth)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: The list of movies
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Movie'
 *       401:
 *         description: Unauthorized
 */
movieRoutes.get('/', authMiddleware, moviesController.getAll);


/**
 * @swagger
 * /movies/{id}:
 *   put:
 *     summary: Update a movie (Requires Auth)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The movie id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Movie'
 *     responses:
 *       200:
 *         description: The updated movie.
 *       400:
 *         description: Validation error.
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Movie not found
 *       409:
 *         description: Movie title already in use.
 */
movieRoutes.put('/:id', authMiddleware, moviesController.update);

/**
 * @swagger
 * /movies/{id}:
 *   delete:
 *     summary: Delete a movie (Requires Auth)
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The movie id
 *     responses:
 *       204:
 *         description: Movie deleted
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Movie not found
 */
movieRoutes.delete('/:id', authMiddleware, moviesController.delete);
