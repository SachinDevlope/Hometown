import { Controller, Get, Post, Body, Param, UseGuards, Req, Delete } from '@nestjs/common';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from '@guards/jwt-auth.guard';

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) { }

  @Get()
  async getAllPosts() {
    return this.postsService.findAll();
  }

  @Get(':id')
  async getPost(@Param('id') id: string) {
    return this.postsService.findById(id);
  }

  @Get('user/:userId')
  async getUserPosts(@Param('userId') userId: string) {
    return this.postsService.findByAuthor(userId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createPost(@Req() req: any, @Body() createPostData: any) {
    return this.postsService.create({ ...createPostData, author: req.user.userId });
  }

  @Post(':id/like')
  @UseGuards(JwtAuthGuard)
  async likePost(@Req() req: any, @Param('id') postId: string) {
    return this.postsService.likePost(postId, req.user.userId);
  }

  @Post(':id/unlike')
  @UseGuards(JwtAuthGuard)
  async unlikePost(@Req() req: any, @Param('id') postId: string) {
    return this.postsService.unlikePost(postId, req.user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deletePost(@Param('id') id: string) {
    return this.postsService.delete(id);
  }
}
