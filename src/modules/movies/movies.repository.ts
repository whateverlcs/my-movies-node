import { Prisma } from '@prisma/client';
import { prisma } from '../../utils/prisma';
import { CreateMovieDTO, UpdateMovieDTO } from './movies.schema';

export class MoviesRepository {
  async create({ genreIds, ...movieData }: CreateMovieDTO) {
    return prisma.movie.create({
      data: {
        ...movieData,
        genres: {
          connect: genreIds.map((id) => ({ id })),
        },
      } as Prisma.MovieCreateInput,
      include: {
        genres: true,
      },
    });
  }

  async findByTitle(title: string) {
    return prisma.movie.findFirst({
      where: { title },
      include: {
        genres: true,
      },
    });
  }

  async findAll() {
    return prisma.movie.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        releaseDate: true,
        budget: true,
        rating: true,
        coverImage: true,
        genres: {
          select: {
            id: true,
            name: true,
          },
        },
        createdAt: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.movie.findUnique({
      where: { id },
      include: {
        genres: true,
      },
    });
  }

  async update(id: string, { genreIds, ...movieData }: UpdateMovieDTO) {
    return prisma.movie.update({
      where: { id },
      data: {
        ...movieData,
        ...(genreIds && {
          genres: {
            set: genreIds.map((id) => ({ id })),
          },
        }),
      } as Prisma.MovieUpdateInput,
      include: {
        genres: true,
      },
    });
  }

  async delete(id: string) {
    return prisma.movie.delete({
      where: { id },
    });
  }
}
