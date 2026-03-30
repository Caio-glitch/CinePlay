import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MoviesService } from '../movies/movies.service';

@Injectable()
export class FavoritesService {
  constructor(
    private prisma: PrismaService,
    private moviesService: MoviesService,
  ) {}

  async add(userId: string, imdbId: string) {
    // Garante que o filme existe na OMDb antes de persistir
    const movie = await this.moviesService.findOrFetchByImdbId(imdbId);

    try {
      const favorite = await this.prisma.favoriteMovie.create({
        data: { userId, movieId: movie.imdbId },
        include: { movie: true },
      });
      return favorite;
    } catch {
      throw new ConflictException('Filme já está nos favoritos');
    }
  }

  async remove(userId: string, imdbId: string) {
    await this.prisma.favoriteMovie.deleteMany({
      where: { userId, movieId: imdbId },
    });
    return { message: 'Removido dos favoritos' };
  }

  async list(userId: string) {
    return this.prisma.favoriteMovie.findMany({
      where: { userId },
      include: { movie: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
