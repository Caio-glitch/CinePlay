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

    * { box-sizing: border-box; }

    .navbar { 
      background: var(--bg-nav); 
      color: #fff; 
      border-bottom: 1px solid #1e293b;
      position: sticky;
      top: 0;
      z-index: 1000;
      width: 100%;
      overflow: hidden;
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;
      height: 60px;
      gap: 12px;
    }

    .brand { 
      font-size: 1.2rem; 
      font-weight: 800; 
      letter-spacing: -0.5px;
      cursor: pointer;
      color: #fff;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .nav-links { 
      display: flex; 
      gap: 12px; 
      flex: 1;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .nav-links::-webkit-scrollbar { display: none; }
    
    .nav-links a { 
      color: var(--text-muted); 
      text-decoration: none; 
      font-size: 0.9rem; 
      font-weight: 500;
      transition: color 0.2s;
      white-space: nowrap;
    }

    .nav-links a:hover, .nav-links a.active { color: #fff; }

    .admin-badge {
      background: rgba(52, 152, 219, 0.1);
      padding: 4px 10px;
      border-radius: 20px;
      border: 1px solid var(--primary);
    }

    .user-control { 
      display: flex; 
      align-items: center; 
      gap: 8px;
      flex-shrink: 0;
    }

    .user-name { 
      font-size: 0.8rem; 
      color: var(--text-muted);
      white-space: nowrap;
      display: none;
    }

    @media (min-width: 640px) {
      .user-name { display: block; }
      .nav-links { gap: 20px; }
    }

    @media (min-width: 768px) {
      .nav-container { padding: 0 24px; height: 70px; }
      .brand { font-size: 1.5rem; }
    }

    .logout-btn { 
      background: transparent; 
      color: #fff; 
      border: 1px solid #334155;
      padding: 6px 12px; 
      border-radius: 8px; 
      cursor: pointer; 
      font-size: 0.85rem;
      transition: all 0.2s;
      white-space: nowrap;
    }

    .logout-btn:hover { background: var(--danger); border-color: var(--danger); }

    .content { 
      padding: 24px 16px; 
      max-width: 1200px; 
      margin: 0 auto; 
      min-height: calc(100vh - 60px);
      width: 100%;
    }

    @media (min-width: 768px) {
      .content { padding: 40px 24px; }
    }
  `]
})
export class AppComponent {
  auth = inject(AuthService);
}