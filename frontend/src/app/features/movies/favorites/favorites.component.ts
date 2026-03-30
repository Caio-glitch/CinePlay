import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxDataGridModule, DxButtonModule } from 'devextreme-angular';
import { MoviesService } from '../../../core/services/movies.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, DxDataGridModule, DxButtonModule],
  template: `
    <h2>Meus Favoritos</h2>

    <dx-data-grid
      [dataSource]="favorites"
      [showBorders]="true"
      [columnAutoWidth]="true"
      [rowAlternationEnabled]="true"
      [noDataText]="'Nenhum filme favorito ainda.'"
    >
      <dxi-column dataField="movie.title" caption="Título" />
      <dxi-column dataField="movie.year" caption="Ano" [width]="80" />
      <dxi-column dataField="movie.genre" caption="Gênero" />
      <dxi-column dataField="movie.imdbRating" caption="IMDb" [width]="80" />
      <dxi-column caption="Ações" cellTemplate="actionsTemplate" [width]="140" />

      <div *dxTemplate="let cell of 'actionsTemplate'">
        <dx-button text="Remover" type="danger" stylingMode="outlined"
          (onClick)="remove(cell.data.movie.imdbId)" />
      </div>
    </dx-data-grid>
  `,
  styles: [`h2 { margin-bottom: 20px; }`],
})
export class FavoritesComponent implements OnInit {
  private moviesService = inject(MoviesService);
  favorites: any[] = [];

  ngOnInit() {
    this.moviesService.getFavorites().subscribe((data) => (this.favorites = data));
  }

  remove(imdbId: string) {
    this.moviesService.removeFavorite(imdbId).subscribe(() => {
      this.favorites = this.favorites.filter((f) => f.movie.imdbId !== imdbId);
    });
  }
}
