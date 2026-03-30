import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DxDataGridModule, DxTabPanelModule, DxButtonModule } from 'devextreme-angular';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, DxDataGridModule, DxTabPanelModule, DxButtonModule],
  template: `
    <h2>Painel Administrativo</h2>

    <dx-tab-panel>
      <dxi-item title="Mais Favoritados">
        <dx-data-grid
          [dataSource]="mostFavorited"
          [showBorders]="true"
          [columnAutoWidth]="true"
          [rowAlternationEnabled]="true"
          [noDataText]="'Nenhum dado disponível.'"
        >
          <dxi-column dataField="movie.title" caption="Título" />
          <dxi-column dataField="movie.year" caption="Ano" [width]="80" />
          <dxi-column dataField="movie.imdbRating" caption="IMDb" [width]="80" />
          <dxi-column dataField="count" caption="Total de favoritos" [width]="160" sortOrder="desc" />
        </dx-data-grid>
      </dxi-item>

      <dxi-item title="Mais Assistidos">
        <dx-data-grid
          [dataSource]="mostWatched"
          [showBorders]="true"
          [columnAutoWidth]="true"
          [rowAlternationEnabled]="true"
          [noDataText]="'Nenhum dado disponível.'"
        >
          <dxi-column dataField="movie.title" caption="Título" />
          <dxi-column dataField="movie.year" caption="Ano" [width]="80" />
          <dxi-column dataField="movie.imdbRating" caption="IMDb" [width]="80" />
          <dxi-column dataField="count" caption="Total de assistidos" [width]="160" sortOrder="desc" />
        </dx-data-grid>
      </dxi-item>

      <dxi-item title="Usuários">
        <dx-data-grid
          [dataSource]="users"
          [showBorders]="true"
          [columnAutoWidth]="true"
          [rowAlternationEnabled]="true"
          [noDataText]="'Nenhum usuário encontrado.'"
        >
          <dxi-column dataField="name" caption="Nome" />
          <dxi-column dataField="email" caption="E-mail" />
          <dxi-column dataField="role" caption="Perfil" [width]="100" />
          <dxi-column dataField="_count.favorites" caption="Favoritos" [width]="100" />
          <dxi-column dataField="_count.watched" caption="Assistidos" [width]="100" />
          <dxi-column dataField="createdAt" caption="Cadastro" [width]="140"
            dataType="date" format="dd/MM/yyyy" />
          <dxi-column caption="Detalhe" cellTemplate="detailTemplate" [width]="120" />

          <div *dxTemplate="let cell of 'detailTemplate'">
            <dx-button text="Ver detalhes" type="normal" stylingMode="outlined"
              [routerLink]="['/admin/users', cell.data.id]" />
          </div>
        </dx-data-grid>
      </dxi-item>
    </dx-tab-panel>
  `,
  styles: [`h2 { margin-bottom: 20px; }`],
})
export class DashboardComponent implements OnInit {
  private adminService = inject(AdminService);

  mostFavorited: any[] = [];
  mostWatched: any[] = [];
  users: any[] = [];

  ngOnInit() {
    this.adminService.getMostFavorited().subscribe((d) => (this.mostFavorited = d));
    this.adminService.getMostWatched().subscribe((d) => (this.mostWatched = d));
    this.adminService.getUsers().subscribe((d) => (this.users = d));
  }
}
