import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MoviesService } from '../movies/movies.service';

@Injectable()
export class WatchedService {
  constructor(
    private prisma: PrismaService,
    private moviesService: MoviesService,
  ) {}

  async mark(userId: string, imdbId: string) {
    const movie = await this.moviesService.findOrFetchByImdbId(imdbId);

    try {
      const watched = await this.prisma.watchedMovie.create({
        data: { userId, movieId: movie.imdbId },
        include: { movie: true },
      });
      return watched;
    } catch {
      throw new ConflictException('Filme já marcado como assistido');
    }
  }

  async unmark(userId: string, imdbId: string) {
    await this.prisma.watchedMovie.deleteMany({
      where: { userId, movieId: imdbId },
    });
    return { message: 'Desmarcado como assistido' };
  }

  async list(userId: string) {
    return this.prisma.watchedMovie.findMany({
      where: { userId },
      include: { movie: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
