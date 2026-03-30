import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxTextBoxModule, DxButtonModule, DxDataGridModule, DxLoadIndicatorModule } from 'devextreme-angular';
import { MoviesService } from '../../../core/services/movies.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, DxTextBoxModule, DxButtonModule, DxDataGridModule, DxLoadIndicatorModule],
  template: `
    <h2>Buscar Filmes</h2>

    <div class="search-bar">
      <dx-text-box
        [(value)]="query"
        placeholder="Digite o título do filme..."
        [width]="400"
        (onEnterKey)="search()"
      />
      <dx-button text="Buscar" type="default" (onClick)="search()" [disabled]="loading" />
    </div>

    <dx-load-indicator [visible]="loading" />

    <p class="error" *ngIf="error">{{ error }}</p>

    <dx-data-grid
      *ngIf="results.length"
      [dataSource]="results"
      [showBorders]="true"
      [columnAutoWidth]="true"
      [rowAlternationEnabled]="true"
    >
      <dxi-column dataField="Poster" caption="Poster" [width]="80" cellTemplate="posterTemplate" />
      <dxi-column dataField="Title" caption="Título" />
      <dxi-column dataField="Year" caption="Ano" [width]="80" />
      <dxi-column dataField="Type" caption="Tipo" [width]="100" />
      <dxi-column caption="Ações" cellTemplate="actionsTemplate" [width]="220" />

      <div *dxTemplate="let cell of 'posterTemplate'">
        <img *ngIf="cell.value && cell.value !== 'N/A'" [src]="cell.value"
          style="width:48px;height:68px;object-fit:cover;border-radius:4px;" />
        <span *ngIf="!cell.value || cell.value === 'N/A'">–</span>
      </div>

      <div *dxTemplate="let cell of 'actionsTemplate'">
        <dx-button text="♥ Favoritar" type="normal" stylingMode="outlined"
          [width]="100" style="margin-right:8px"
          (onClick)="addFavorite(cell.data.imdbID)" />
        <dx-button text="✓ Assistido" type="success" stylingMode="outlined"
          [width]="100"
          (onClick)="markWatched(cell.data.imdbID)" />
      </div>
    </dx-data-grid>

    <p *ngIf="searched && !loading && results.length === 0" class="empty">
      Nenhum filme encontrado para "{{ query }}".
    </p>
  `,
  styles: [`
    h2 { margin-bottom: 20px; }
    .search-bar { display:flex; gap:12px; align-items:center; margin-bottom:20px; }
    .error { color:#e74c3c; margin-bottom:12px; }
    .empty { color:#888; margin-top:20px; }
  `],
})
export class SearchComponent {
  private moviesService = inject(MoviesService);

  query = '';
  results: any[] = [];
  loading = false;
  error = '';
  searched = false;

  search() {
    if (!this.query.trim()) return;
    this.loading = true;
    this.error = '';
    this.searched = true;
    this.moviesService.search(this.query).subscribe({
      next: (res) => {
        this.results = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao buscar filmes. Tente novamente.';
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

  markWatched(imdbId: string) {
    this.moviesService.markWatched(imdbId).subscribe({
      next: () => alert('Marcado como assistido!'),
      error: (err) => alert(err.error?.message ?? 'Erro ao marcar como assistido'),
    });
  }
}
