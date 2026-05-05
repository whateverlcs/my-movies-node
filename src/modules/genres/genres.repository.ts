import { prisma } from '../../utils/prisma';
import { CreateGenreDTO, UpdateGenreDTO } from './genres.schema';

export class GenresRepository {
  async create(data: CreateGenreDTO) {
    return prisma.genre.create({
      data,
    });
  }

  async findByName(name: string) {
    return prisma.genre.findUnique({
      where: { name },
    });
  }

  async findAll() {
    return prisma.genre.findMany({
      select: {
        id: true,
        name: true,
        createdAt: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.genre.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: UpdateGenreDTO) {
    return prisma.genre.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.genre.delete({
      where: { id },
    });
  }
}
