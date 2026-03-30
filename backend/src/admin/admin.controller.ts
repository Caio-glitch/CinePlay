import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard, RolesGuard, Roles } from '../common/guards';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('rankings/favorited')
  mostFavorited(@Query('limit') limit?: string) {
    return this.adminService.getMostFavorited(limit ? parseInt(limit) : 10);
  }

  @Get('rankings/watched')
  mostWatched(@Query('limit') limit?: string) {
    return this.adminService.getMostWatched(limit ? parseInt(limit) : 10);
  }

  @Get('users')
  listUsers() {
    return this.adminService.listUsers();
  }

  @Get('users/:id')
  getUserDetail(@Param('id') id: string) {
    return this.adminService.getUserDetail(id);
  }
}
