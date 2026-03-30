import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { WatchedService } from './watched.service';
import { JwtAuthGuard } from '../common/guards';
import { CurrentUser } from '../common/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('watched')
export class WatchedController {
  constructor(private watchedService: WatchedService) {}

  @Get()
  list(@CurrentUser() user: any) {
    return this.watchedService.list(user.id);
  }

  @Post()
  mark(@CurrentUser() user: any, @Body('imdbId') imdbId: string) {
    return this.watchedService.mark(user.id, imdbId);
  }

  @Delete(':imdbId')
  unmark(@CurrentUser() user: any, @Param('imdbId') imdbId: string) {
    return this.watchedService.unmark(user.id, imdbId);
  }
}
