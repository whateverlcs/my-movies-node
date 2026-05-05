import { AppError } from '../../middlewares/errorHandler';
import { MoviesRepository } from './movies.repository';
import { CreateMovieDTO, UpdateMovieDTO } from './movies.schema';

export class MoviesService {
  private moviesRepository: MoviesRepository;

  constructor() {
    this.moviesRepository = new MoviesRepository();
  }

  async createMovie(data: CreateMovieDTO) {
    const titleExists = await this.moviesRepository.findByTitle(data.title);

    if (titleExists) {
      throw new AppError('Movie already exists', 409);
    }

    const movie = await this.moviesRepository.create({
      ...data,
    });

    return movie;
  }

  async getMovieByTitle(title: string) {
    const movie = await this.moviesRepository.findByTitle(title);

    if (!movie) {
      throw new AppError('Movie not found', 404);
    }

    return movie;
  }

  async getAllMovies() {
    return this.moviesRepository.findAll();
  }

  async getMovieById(id: string) {
    const movie = await this.moviesRepository.findById(id);

    if (!movie) {
      throw new AppError('Movie not found', 404);
    }

    return movie;
  }

  async updateMovie(id: string, data: UpdateMovieDTO) {
    await this.getMovieById(id);

    if (data.title) {
      const titleExists = await this.moviesRepository.findByTitle(data.title);
      if (titleExists && titleExists.id !== id) {
        throw new AppError('Movie title already in use', 409);
      }
    }

    return this.moviesRepository.update(id, data);
  }

  async deleteMovie(id: string) {
    await this.getMovieById(id);
    return this.moviesRepository.delete(id);
  }
}
