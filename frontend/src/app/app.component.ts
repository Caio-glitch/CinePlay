import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'; // Adicionado RouterLinkActive
import { CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar" *ngIf="auth.isLoggedIn()">
      <div class="nav-container">
        <span class="brand" routerLink="/movies">
          <span class="icon">🎬</span> CinePlay
        </span>
        
        <div class="nav-links">
          <a routerLink="/movies" routerLinkActive="active">Buscar</a>
          <a routerLink="/movies/favorites" routerLinkActive="active">Favoritos</a>
          <a routerLink="/movies/watched" routerLinkActive="active">Assistidos</a>
          <a routerLink="/admin" *ngIf="auth.isAdmin()" routerLinkActive="active" class="admin-badge">Admin</a>
        </div>

        <div class="user-control">
          <span class="user-name" *ngIf="auth.getUser()">Olá, {{ auth.getUser().name }}</span>
          <button class="logout-btn" (click)="auth.logout()">Sair</button>
        </div>
      </div>
    </nav>

    <main class="content">
      <router-outlet />
    </main>
  `,
  styles: [`
    :host { --primary: #3498db; --danger: #e74c3c; --bg-nav: #0f172a; --text-muted: #94a3b8; }

    .navbar { 
      background: var(--bg-nav); 
      color: #fff; 
      border-bottom: 1px solid #1e293b;
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      height: 70px;
    }

    .brand { 
      font-size: 1.5rem; 
      font-weight: 800; 
      letter-spacing: -0.5px;
      cursor: pointer;
      background: linear-gradient(45deg, #fff, #94a3b8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .nav-links { display: flex; gap: 24px; margin-left: 40px; flex: 1; }
    
    .nav-links a { 
      color: var(--text-muted); 
      text-decoration: none; 
      font-size: 0.95rem; 
      font-weight: 500;
      transition: all 0.2s ease;
      position: relative;
    }

    .nav-links a:hover, .nav-links a.active { color: #fff; }

    /* Indicador de página ativa */
    .nav-links a.active::after {
      content: '';
      position: absolute;
      bottom: -24px;
      left: 0;
      width: 100%;
      height: 3px;
      background: var(--primary);
      border-radius: 3px 3px 0 0;
    }

    .admin-badge {
      background: rgba(52, 152, 219, 0.1);
      padding: 4px 12px;
      border-radius: 20px;
      border: 1px solid var(--primary);
    }

    .user-control { display: flex; align-items: center; gap: 20px; }
    .user-name { font-size: 0.85rem; color: var(--text-muted); }

    .logout-btn { 
      background: transparent; 
      color: #fff; 
      border: 1px solid #334155;
      padding: 8px 18px; 
      border-radius: 8px; 
      cursor: pointer; 
      font-size: 0.9rem;
      transition: all 0.2s;
    }

    .logout-btn:hover { background: var(--danger); border-color: var(--danger); }

    .content { 
      padding: 40px 24px; 
      max-width: 1200px; 
      margin: 0 auto; 
      min-height: calc(100vh - 70px);
    }
  `],
})
export class AppComponent {
  auth = inject(AuthService);
}