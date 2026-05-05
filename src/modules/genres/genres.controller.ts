import { Request, Response } from 'express';
import { GenresService } from './genres.service';
import { createGenreSchema, updateGenreSchema } from './genres.schema';

export class GenresController {
  private genresService: GenresService;

  constructor() {
    this.genresService = new GenresService();
  }

  create = async (req: Request, res: Response) => {
    const data = createGenreSchema.parse(req.body);
    const genre = await this.genresService.createGenre(data);

    return res.status(201).json(genre);
  };

  getAll = async (_req: Request, res: Response) => {
    const genres = await this.genresService.getAllGenres();

    return res.json(genres);
  };

  getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const genre = await this.genresService.getGenreById(id);

    return res.json(genre);
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = updateGenreSchema.parse(req.body);
    const genre = await this.genresService.updateGenre(id, data);

    return res.json(genre);
  };

  delete = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.genresService.deleteGenre(id);

    return res.status(204).send();
  };
}
