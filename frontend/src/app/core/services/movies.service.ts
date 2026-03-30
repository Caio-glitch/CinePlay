import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Interface para garantir consistência nos dados
export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type?: string;
}

// Interface para a resposta padrão da OMDb
interface OMDbResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
}

const API = '/api';

@Injectable({ providedIn: 'root' })
export class MoviesService {
  private http = inject(HttpClient);

  /**
   * Busca filmes pelo título. 
   * Mapeia a resposta para retornar apenas o array de filmes.
   */
  search(title: string): Observable<Movie[]> {
    const params = new HttpParams().set('title', title);
    return this.http.get<OMDbResponse>(`${API}/movies/search`, { params }).pipe(
      map((res: any) => res.results || [])
    );
  }

  // === Seção de Favoritos ===

  getFavorites(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${API}/favorites`);
  }

  addFavorite(imdbId: string): Observable<Movie> {
    return this.http.post<Movie>(`${API}/favorites`, { imdbId });
  }

  removeFavorite(imdbId: string): Observable<void> {
    return this.http.delete<void>(`${API}/favorites/${imdbId}`);
  }

  // === Seção de Assistidos ===

  getWatched(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${API}/watched`);
  }

  markWatched(imdbId: string): Observable<Movie> {
    return this.http.post<Movie>(`${API}/watched`, { imdbId });
  }

  unmarkWatched(imdbId: string): Observable<void> {
    return this.http.delete<void>(`${API}/watched/${imdbId}`);
  }
}
