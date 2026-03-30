import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MoviesService } from '../../services/movies.service';
import { Movie, MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCardComponent],
  template: `
    <div class="container">
      <header class="search-header">
        <h1>Explorar Filmes</h1>
        <div class="search-box">
          <input [(ngModel)]="query" (keyup.enter)="search()" placeholder="Ex: Batman, Matrix...">
          <button (click)="search()">Buscar</button>
        </div>
      </header>

      <div class="movie-grid" *ngIf="movies.length > 0">
        <app-movie-card *ngFor="let m of movies" [movie]="m" />
      </div>

      <div class="empty-state" *ngIf="movies.length === 0">
        <p>Busque por um título para começar a explorar.</p>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; }
    .search-header { text-align: center; margin-bottom: 40px; }
    
    .search-box { 
      display: flex; gap: 10px; max-width: 500px; margin: 20px auto; 
    }
    input { 
      flex: 1; padding: 12px; border-radius: 8px; border: 1px solid #334155;
      background: #0f172a; color: white;
    }
    button { 
      padding: 0 24px; background: #3498db; color: white; 
      border: none; border-radius: 8px; cursor: pointer;
    }

    /* A Mágica da Grid */
    .movie-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 25px;
    }

    .empty-state { text-align: center; color: #64748b; margin-top: 100px; }
  `]
})
export class MoviesComponent {
  private movieService = inject(MoviesService);
  query = '';
  movies: Movie[] = [];

  search() {
    if (!this.query) return;
    this.movieService.search(this.query).subscribe(res => this.movies = res);
  }
}