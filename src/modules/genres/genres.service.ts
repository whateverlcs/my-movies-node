import { AppError } from '../../middlewares/errorHandler';
import { GenresRepository } from './genres.repository';
import { CreateGenreDTO, UpdateGenreDTO } from './genres.schema';

export class GenresService {
  private genresRepository: GenresRepository;

  constructor() {
    this.genresRepository = new GenresRepository();
  }

  async createGenre(data: CreateGenreDTO) {
    const nameExists = await this.genresRepository.findByName(data.name);

    if (nameExists) {
      throw new AppError('Genre already exists', 409);
    }

    const genre = await this.genresRepository.create({
      ...data,
    });

    return genre;
  }

  async getAllGenres() {
    return this.genresRepository.findAll();
  }

  async getGenreById(id: string) {
    const genre = await this.genresRepository.findById(id);

    if (!genre) {
      throw new AppError('Genre not found', 404);
    }

    return genre;
  }

  async updateGenre(id: string, data: UpdateGenreDTO) {
    await this.getGenreById(id);

    if (data.name) {
      const nameExists = await this.genresRepository.findByName(data.name);
      if (nameExists && nameExists.id !== id) {
        throw new AppError('Genre name already in use', 409);
      }
    }

    return this.genresRepository.update(id, data);
  }

  async deleteGenre(id: string) {
    await this.getGenreById(id);
    return this.genresRepository.delete(id);
  }
}
