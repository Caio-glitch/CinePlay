import { Injectable, NotFoundException, BadGatewayException } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';

const OMDB_BASE = 'https://www.omdbapi.com';

@Injectable()
export class MoviesService {
  private readonly apiKey = process.env.OMDB_API_KEY;

  constructor(private prisma: PrismaService) {}

  async searchByTitle(title: string) {
    try {
      const { data } = await axios.get(OMDB_BASE, {
        params: { apikey: this.apiKey, s: title, type: 'movie' },
        timeout: 8000,
      });

      if (data.Response === 'False') {
        return { results: [], total: 0 };
      }

      return {
        results: data.Search,
        total: parseInt(data.totalResults, 10),
      };
    } catch {
      throw new BadGatewayException('Falha ao conectar com a API OMDb');
    }
  }

  async findOrFetchByImdbId(imdbId: string) {
    // Verifica se já existe no banco
    const cached = await this.prisma.movie.findUnique({ where: { imdbId } });
    if (cached) return cached;

    // Busca na OMDb
    try {
      const { data } = await axios.get(OMDB_BASE, {
        params: { apikey: this.apiKey, i: imdbId, plot: 'short' },
        timeout: 8000,
      });

      if (data.Response === 'False') {
        throw new NotFoundException(`Filme com imdbId "${imdbId}" não encontrado na OMDb`);
      }

      // Persiste o filme
      return await this.prisma.movie.upsert({
        where: { imdbId },
        create: {
          imdbId: data.imdbID,
          title: data.Title,
          year: data.Year,
          poster: data.Poster !== 'N/A' ? data.Poster : null,
          plot: data.Plot !== 'N/A' ? data.Plot : null,
          director: data.Director !== 'N/A' ? data.Director : null,
          genre: data.Genre !== 'N/A' ? data.Genre : null,
          imdbRating: data.imdbRating !== 'N/A' ? data.imdbRating : null,
        },
        update: {},
      });
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new BadGatewayException('Falha ao conectar com a API OMDb');
    }
  }
}
