import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MoviesService } from '../../../core/services/movies.service';
import { MovieCardComponent, Movie } from '../../../core/components/movie-card/movie-card.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCardComponent],
  template: `
    <div class="page">

      <div class="hero">
        <h1>Explorar Filmes</h1>
        <p class="subtitle">Descubra, favorite e acompanhe seus filmes</p>
        <div class="search-box">
          <input
            [(ngModel)]="query"
            (keyup.enter)="search()"
            placeholder="Ex: Batman, Matrix, Star Wars..."
          />
          <button (click)="search()" [disabled]="loading">
            {{ loading ? 'Buscando...' : 'Buscar' }}
          </button>
        </div>
      </div>

      <div class="section-header" *ngIf="!searched && results.length > 0">
        <span class="section-title">Em destaque</span>
      </div>

      <div class="section-header" *ngIf="searched && results.length > 0">
        <span class="section-title">Resultados para "{{ lastQuery }}"</span>
        <small>{{ results.length }} filmes encontrados</small>
      </div>

      <div class="movie-grid" *ngIf="results.length > 0">
        <app-movie-card
          *ngFor="let m of results"
          [movie]="m"
          [isFavorited]="false"
          (onToggleFavorite)="addFavorite(m.imdbID)"
        />
      </div>

      <div class="loading" *ngIf="loading">
        <div class="spinner"></div>
        <p>Carregando filmes...</p>
      </div>

      <div class="empty-state" *ngIf="searched && !loading && results.length === 0">
        <span class="empty-icon">🔍</span>
        <p>Nenhum filme encontrado para <strong>"{{ lastQuery }}"</strong></p>
        <small>Tente outro título</small>
      </div>

      <p class="error" *ngIf="error">{{ error }}</p>

    </div>
  `,
  styles: [`
    .page {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 16px 48px;
    }

    .hero {
      text-align: center;
      padding: 48px 16px 40px;
    }

    .hero h1 {
      font-size: clamp(1.6rem, 4vw, 2.6rem);
      font-weight: 700;
      margin: 0 0 8px;
    }

    .subtitle {
      color: #94a3b8;
      margin: 0 0 28px;
      font-size: 1rem;
    }

    .search-box {
      display: flex;
      gap: 10px;
      max-width: 560px;
      margin: 0 auto;
    }

    input {
      flex: 1;
      padding: 13px 16px;
      border-radius: 10px;
      border: 1px solid #334155;
      background: #1e293b;
      color: #fff;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s;
      min-width: 0;
    }

    input:focus { border-color: #3b82f6; }
    input::placeholder { color: #64748b; }

    button {
      padding: 13px 24px;
      background: #3b82f6;
      color: #fff;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.95rem;
      white-space: nowrap;
      transition: background 0.2s;
      flex-shrink: 0;
    }

    button:hover:not(:disabled) { background: #2563eb; }
    button:disabled { background: #475569; cursor: not-allowed; }

    .section-header {
      display: flex;
      align-items: baseline;
      gap: 12px;
      margin-bottom: 20px;
      padding: 0 4px;
    }

    .section-title {
      font-size: 1.2rem;
      font-weight: 700;
    }

    .section-header small {
      color: #64748b;
      font-size: 0.85rem;
    }

    .movie-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    @media (min-width: 480px) {
      .movie-grid { grid-template-columns: repeat(3, 1fr); }
    }

    @media (min-width: 640px) {
      .search-box { flex-direction: row; }
      .movie-grid { grid-template-columns: repeat(3, 1fr); gap: 16px; }
    }

    @media (min-width: 768px) {
      .movie-grid { grid-template-columns: repeat(4, 1fr); gap: 20px; }
    }

    @media (min-width: 1024px) {
      .movie-grid { grid-template-columns: repeat(5, 1fr); gap: 24px; }
    }

    @media (min-width: 1280px) {
      .movie-grid { grid-template-columns: repeat(6, 1fr); }
    }

    @media (max-width: 480px) {
      .search-box { flex-direction: column; }
      button { width: 100%; }
      .hero { padding: 32px 8px 24px; }
    }

    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 80px 20px;
      color: #64748b;
      gap: 16px;
    }

    .spinner {
      width: 36px;
      height: 36px;
      border: 3px solid #1e293b;
      border-top-color: #3b82f6;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      color: #64748b;
    }

    .empty-icon { font-size: 3rem; display: block; margin-bottom: 16px; }
    .empty-state p { font-size: 1.05rem; margin: 0 0 8px; color: #94a3b8; }
    .empty-state strong { color: #cbd5e1; }
    .empty-state small { font-size: 0.9rem; }

    .error { color: #f87171; text-align: center; margin-top: 20px; }
  `]
})
export class SearchComponent implements OnInit {
  private moviesService = inject(MoviesService);

  query = '';
  lastQuery = '';
  results: Movie[] = [];
  loading = false;
  error = '';
  searched = false;

  ngOnInit() {
    this.loadFeatured();
  }

  loadFeatured() {
    this.loading = true;
    this.moviesService.search('Star Wars').subscribe({
      next: (res) => {
        this.results = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  search() {
    if (!this.query.trim()) return;
    this.loading = true;
    this.error = '';
    this.searched = true;
    this.lastQuery = this.query;
    this.moviesService.search(this.query).subscribe({
      next: (res) => {
        this.results = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao buscar filmes. Tente novamente.';
        this.results = [];
        this.loading = false;
      },
    });
  }

  addFavorite(imdbId: string) {
    this.moviesService.addFavorite(imdbId).subscribe({
      next: () => alert('Adicionado aos favoritos!'),
      error: (err) => alert(err.error?.message ?? 'Erro ao favoritar'),
    });
  }
}