import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxDataGridModule, DxButtonModule } from 'devextreme-angular';
import { MoviesService } from '../../../core/services/movies.service';

@Component({
  selector: 'app-watched',
  standalone: true,
  imports: [CommonModule, DxDataGridModule, DxButtonModule],
  template: `
    <h2>Filmes Assistidos</h2>

    <dx-data-grid
      [dataSource]="watched"
      [showBorders]="true"
      [columnAutoWidth]="true"
      [rowAlternationEnabled]="true"
      [noDataText]="'Nenhum filme marcado como assistido ainda.'"
    >
      <dxi-column dataField="movie.title" caption="Título" />
      <dxi-column dataField="movie.year" caption="Ano" [width]="80" />
      <dxi-column dataField="movie.genre" caption="Gênero" />
      <dxi-column dataField="movie.imdbRating" caption="IMDb" [width]="80" />
      <dxi-column dataField="createdAt" caption="Assistido em" [width]="160"
        dataType="date" format="dd/MM/yyyy HH:mm" />
      <dxi-column caption="Ações" cellTemplate="actionsTemplate" [width]="140" />

      <div *dxTemplate="let cell of 'actionsTemplate'">
        <dx-button text="Remover" type="danger" stylingMode="outlined"
          (onClick)="unmark(cell.data.movie.imdbId)" />
      </div>
    </dx-data-grid>
  `,
  styles: [`h2 { margin-bottom: 20px; }`],
})
export class WatchedComponent implements OnInit {
  private moviesService = inject(MoviesService);
  watched: any[] = [];

  ngOnInit() {
    this.moviesService.getWatched().subscribe((data) => (this.watched = data));
  }

  unmark(imdbId: string) {
    this.moviesService.unmarkWatched(imdbId).subscribe(() => {
      this.watched = this.watched.filter((w) => w.movie.imdbId !== imdbId);
    });
  }
}
