import { Router } from 'express';
import { GenresController } from './genres.controller';
import { authMiddleware } from '../../middlewares/authMiddleware';

export const genreRoutes = Router();
const genresController = new GenresController();

/**
 * @swagger
 * components:
 *   schemas:
 *     Genre:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the genre
 *         name:
 *           type: string
 *           description: The name of the genre
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation date
 */

/**
 * @swagger
 * /genres:
 *   post:
 *     summary: Create a new genre (Requires Auth)
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Genre'
 *     responses:
 *       201:
 *         description: The created genre.
 *       400:
 *         description: Validation error.
 *       401:
 *         description: Unauthorized
 *       409:
 *         description: Genre already exists.
 */
genreRoutes.post('/', authMiddleware, genresController.create);

/**
 * @swagger
 * /genres:
 *   get:
 *     summary: Returns the list of all genres (Requires Auth)
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: The list of genres
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Genre'
 *       401:
 *         description: Unauthorized
 */
genreRoutes.get('/', authMiddleware, genresController.getAll);

/**
 * @swagger
 * /genres/{id}:
 *   get:
 *     summary: Get a genre by id (Requires Auth)
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The genre id
 *     responses:
 *       200:
 *         description: The genre with the specified id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Genre'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Genre not found
 */
genreRoutes.get('/:id', authMiddleware, genresController.getById);

/**
 * @swagger
 * /genres/{id}:
 *   put:
 *     summary: Update a genre (Requires Auth)
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The genre id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Genre'
 *     responses:
 *       200:
 *         description: The updated genre.
 *       400:
 *         description: Validation error.
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Genre not found
 *       409:
 *         description: Genre name already in use.
 */
genreRoutes.put('/:id', authMiddleware, genresController.update);

/**
 * @swagger
 * /genres/{id}:
 *   delete:
 *     summary: Delete a genre (Requires Auth)
 *     tags: [Genres]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The genre id
 *     responses:
 *       204:
 *         description: Genre deleted
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Genre not found
 */
genreRoutes.delete('/:id', authMiddleware, genresController.delete);
