import { Controller, Get, Post, Body, Param, UseGuards, Req, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '@guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) { }

  @Get()
  async getAllUsers() {
    return this.usersService.findAll();
  }

  @Get('profile/:id')
  async getUserProfile(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Put('profile')
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Req() req: any, @Body() updateData: any) {
    return this.usersService.updateProfile(req.user.userId, updateData);
  }

  @Post('follow/:userId')
  @UseGuards(JwtAuthGuard)
  async followUser(@Req() req: any, @Param('userId') userId: string) {
    return this.usersService.addFollowing(req.user.userId, userId);
  }

  @Post('unfollow/:userId')
  @UseGuards(JwtAuthGuard)
  async unfollowUser(@Req() req: any, @Param('userId') userId: string) {
    return this.usersService.removeFollowing(req.user.userId, userId);
  }
}
