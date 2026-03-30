import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

// Interface simples para tipar o filme (você pode mover para um arquivo .ts separado depois)
export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type?: string;
  Rating?: string; // Nota opcional (ex: OMDb não dá em buscas simples)
}

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" (click)="goToDetails()">
      <div class="poster-container">
        <img 
          [src]="movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'assets/no-poster.png'" 
          [alt]="movie.Title + ' Poster'"
          class="poster"
        />
        
        <span class="rating-badge" *ngIf="movie.Rating">⭐️ {{ movie.Rating }}</span>
        
        <button 
          class="fav-btn" 
          [class.favorited]="isFavorited"
          (click)="toggleFavorite($event)"
          title="Adicionar aos Favoritos"
        >
          {{ isFavorited ? '★' : '☆' }}
        </button>
      </div>

      <div class="movie-info">
        <h3 class="title">{{ movie.Title }}</h3>
        <p class="meta">{{ movie.Year }} • {{ movie.Type | titlecase }}</p>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; --card-radius: 12px; }

    .card {
      background: #1e293b; /* Fundo ligeiramente mais claro que a nav */
      border-radius: var(--card-radius);
      overflow: hidden;
      cursor: pointer;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.2);
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      height: 100%; /* Para preencher a grid */
      display: flex; flex-direction: column;
    }

    /* === Efeito de Zoom (O Passo 3 solicitado!) === */
    .card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2);
    }

    .poster-container { 
      position: relative; 
      width: 100%; 
      padding-top: 150%; /* Mantém a proporção de pôster 2:3 */
      overflow: hidden; 
    }

    .poster {
      position: absolute; top: 0; left: 0; 
      width: 100%; height: 100%; 
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    /* Zoom suave do pôster dentro do card */
    .card:hover .poster { transform: scale(1.05); }

    .fav-btn {
      position: absolute; top: 12px; right: 12px;
      background: rgba(15, 23, 42, 0.7); /* Fundo nav esmaecido */
      color: #fff; border: none;
      width: 36px; height: 36px;
      border-radius: 50%; cursor: pointer;
      font-size: 20px;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.2s ease;
      z-index: 10; backdrop-filter: blur(4px); /* Efeito blur moderno */
    }

    .fav-btn:hover { background: rgba(52, 152, 219, 0.9); transform: scale(1.1); }
    .fav-btn.favorited { color: #f1c40f; }

    .rating-badge {
      position: absolute; bottom: 12px; left: 12px;
      background: #10b981; color: #fff;
      padding: 4px 8px; border-radius: 4px;
      font-size: 11px; font-weight: bold;
    }

    .movie-info { padding: 16px; flex-grow: 1; display:flex; flex-direction:column; justify-content:space-between;}
    .title { 
      font-size: 1.05rem; font-weight: 700; margin: 0 0 6px; color: #fff;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
      line-height: 1.3;
    }
    .meta { font-size: 0.85rem; color: #94a3b8; margin: 0; }
  `],
})
export class MovieCardComponent {
  @Input() movie!: Movie;
  @Input() isFavorited: boolean = false; // Recebe se já está favoritado
  @Output() onToggleFavorite = new EventEmitter<void>();

  private router = inject(Router);

  goToDetails() {
    // Redireciona para a página de detalhes, ex: /movies/tt12345
    this.router.navigate(['/movies', this.movie.imdbID]);
  }

  toggleFavorite(event: Event) {
    event.stopPropagation(); // Impede o clique de abrir a página de detalhes
    this.isFavorited = !this.isFavorited;
    this.onToggleFavorite.emit();
    // Aqui você também chamaria o serviço para gravar no banco
  }
}

