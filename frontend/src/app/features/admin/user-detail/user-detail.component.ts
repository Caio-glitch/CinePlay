import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DxDataGridModule, DxButtonModule } from 'devextreme-angular';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, DxDataGridModule, DxButtonModule],
  template: `
    <dx-button text="← Voltar" type="normal" stylingMode="text" routerLink="/admin" />

    <ng-container *ngIf="user">
      <div class="user-header">
        <div>
          <h2>{{ user.name }}</h2>
          <p class="email">{{ user.email }}</p>
        </div>
        <span class="badge" [class.admin]="user.role === 'ADMIN'">{{ user.role }}</span>
      </div>

      <h3>Favoritos ({{ user.favorites?.length ?? 0 }})</h3>
      <dx-data-grid
        [dataSource]="user.favorites"
        [showBorders]="true"
        [columnAutoWidth]="true"
        [rowAlternationEnabled]="true"
        [noDataText]="'Nenhum favorito.'"
      >
        <dxi-column dataField="movie.title" caption="Título" />
        <dxi-column dataField="movie.year" caption="Ano" [width]="80" />
        <dxi-column dataField="movie.genre" caption="Gênero" />
        <dxi-column dataField="movie.imdbRating" caption="IMDb" [width]="80" />
        <dxi-column dataField="createdAt" caption="Adicionado em" [width]="160"
          dataType="date" format="dd/MM/yyyy" />
      </dx-data-grid>

      <h3 style="margin-top:32px">Assistidos ({{ user.watched?.length ?? 0 }})</h3>
      <dx-data-grid
        [dataSource]="user.watched"
        [showBorders]="true"
        [columnAutoWidth]="true"
        [rowAlternationEnabled]="true"
        [noDataText]="'Nenhum assistido.'"
      >
        <dxi-column dataField="movie.title" caption="Título" />
        <dxi-column dataField="movie.year" caption="Ano" [width]="80" />
        <dxi-column dataField="movie.genre" caption="Gênero" />
        <dxi-column dataField="movie.imdbRating" caption="IMDb" [width]="80" />
        <dxi-column dataField="createdAt" caption="Assistido em" [width]="160"
          dataType="date" format="dd/MM/yyyy" />
      </dx-data-grid>
    </ng-container>

    <p *ngIf="!user && loaded" style="color:#888">Usuário não encontrado.</p>
  `,
  styles: [`
    .user-header { display:flex; align-items:center; justify-content:space-between;
      margin: 16px 0 24px; }
    h2 { margin:0; }
    .email { color:#888; margin:4px 0 0; font-size:14px; }
    .badge { padding:4px 12px; border-radius:20px; font-size:12px; font-weight:600;
      background:#e8f4fd; color:#2980b9; }
    .badge.admin { background:#fdecea; color:#c0392b; }
    h3 { margin-bottom:12px; font-size:16px; }
  `],
})
export class UserDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private adminService = inject(AdminService);

  user: any = null;
  loaded = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.adminService.getUserDetail(id).subscribe({
      next: (data) => { this.user = data; this.loaded = true; },
      error: () => { this.loaded = true; },
    });
  }
}
