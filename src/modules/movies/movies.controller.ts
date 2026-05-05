import { Request, Response } from 'express';
import { MoviesService } from './movies.service';
import { createMovieSchema, updateMovieSchema } from './movies.schema';

export class MoviesController {
  private moviesService: MoviesService;

  constructor() {
    this.moviesService = new MoviesService();
  }

  create = async (req: Request, res: Response) => {
    const data = createMovieSchema.parse(req.body);
    const movie = await this.moviesService.createMovie(data);

    return res.status(201).json(movie);
  };

  getByTitle = async (req: Request, res: Response) => {
    const { title } = req.params;
    const movie = await this.moviesService.getMovieByTitle(title);

    return res.json(movie);
  };

  getAll = async (_req: Request, res: Response) => {
    const movies = await this.moviesService.getAllMovies();

    return res.json(movies);
  };

  getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const movie = await this.moviesService.getMovieById(id);

    return res.json(movie);
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = updateMovieSchema.parse(req.body);
    const movie = await this.moviesService.updateMovie(id, data);

    return res.json(movie);
  };

  delete = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.moviesService.deleteMovie(id);

    return res.status(204).send();
  };
}
