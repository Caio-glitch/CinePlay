import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { JwtAuthGuard } from '../common/guards';
import { CurrentUser } from '../common/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('favorites')
export class FavoritesController {
  constructor(private favoritesService: FavoritesService) {}

  @Get()
  list(@CurrentUser() user: any) {
    return this.favoritesService.list(user.id);
  }

  @Post()
  add(@CurrentUser() user: any, @Body('imdbId') imdbId: string) {
    return this.favoritesService.add(user.id, imdbId);
  }

  @Delete(':imdbId')
  remove(@CurrentUser() user: any, @Param('imdbId') imdbId: string) {
    return this.favoritesService.remove(user.id, imdbId);
  }
}
