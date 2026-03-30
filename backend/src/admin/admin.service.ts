import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getMostFavorited(limit = 10) {
    const results = await this.prisma.favoriteMovie.groupBy({
      by: ['movieId'],
      _count: { movieId: true },
      orderBy: { _count: { movieId: 'desc' } },
      take: limit,
    });

    const movies = await this.prisma.movie.findMany({
      where: { imdbId: { in: results.map((r) => r.movieId) } },
    });

    return results.map((r) => ({
      movie: movies.find((m) => m.imdbId === r.movieId),
      count: r._count.movieId,
    }));
  }

  async getMostWatched(limit = 10) {
    const results = await this.prisma.watchedMovie.groupBy({
      by: ['movieId'],
      _count: { movieId: true },
      orderBy: { _count: { movieId: 'desc' } },
      take: limit,
    });

    const movies = await this.prisma.movie.findMany({
      where: { imdbId: { in: results.map((r) => r.movieId) } },
    });

    return results.map((r) => ({
      movie: movies.find((m) => m.imdbId === r.movieId),
      count: r._count.movieId,
    }));
  }

  async listUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { favorites: true, watched: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getUserDetail(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        favorites: { include: { movie: true }, orderBy: { createdAt: 'desc' } },
        watched: { include: { movie: true }, orderBy: { createdAt: 'desc' } },
      },
    });
  }
}
