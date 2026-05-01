import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Req,
  Delete,
  Query,
  NotFoundException,
  ForbiddenException, // ✅ better than generic Error
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from '@guards/jwt-auth.guard';

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  // Get all posts or filter by community
  @Get()
  async getAllPosts(@Query('communityId') communityId?: string) {
    return this.postsService.findAll(communityId);
  }

  // Get posts for user's joined communities (HOME FEED)
  @UseGuards(JwtAuthGuard)
  @Get('feed/my')
  async getMyFeed(@Req() req: any) {
    // ✅ FIX 1: add type to `c`
    const joinedCommunities =
      req.user.joinedCommunities?.map(
        (c: { communityId: string }) => c.communityId
      ) || [];

    return this.postsService.findForUser(joinedCommunities);
  }

  // Get posts by community
  @Get('community/:communityId')
  async getPostsByCommunity(@Param('communityId') communityId: string) {
    return this.postsService.findByCommunity(communityId);
  }

  // Get single post
  @Get(':id')
  async getPost(@Param('id') id: string) {
    return this.postsService.findById(id);
  }

  // Get user's posts
  @Get('user/:userId')
  async getUserPosts(@Param('userId') userId: string) {
    return this.postsService.findByAuthor(userId);
  }

  // Create post
  @Post()
  @UseGuards(JwtAuthGuard)
  async createPost(@Req() req: any, @Body() createPostData: any) {
    return this.postsService.create({
      ...createPostData,
      author: req.user.sub,
      location: req.user.location,
    });
  }

  // Like post
  @Post(':id/like')
  @UseGuards(JwtAuthGuard)
  async likePost(@Req() req: any, @Param('id') postId: string) {
    return this.postsService.likePost(postId, req.user.sub);
  }

  // Unlike post
  @Post(':id/unlike')
  @UseGuards(JwtAuthGuard)
  async unlikePost(@Req() req: any, @Param('id') postId: string) {
    return this.postsService.unlikePost(postId, req.user.sub);
  }

  // Add comment
  @Post(':id/comment')
  @UseGuards(JwtAuthGuard)
  async addComment(
    @Req() req: any,
    @Param('id') postId: string,
    @Body() body: { text: string },
  ) {
    return this.postsService.addComment(postId, req.user.sub, body.text);
  }

  // Delete comment
  @Delete(':postId/comment/:commentId')
  @UseGuards(JwtAuthGuard)
  async deleteComment(
    @Req() req: any,
    @Param('postId') postId: string,
    @Param('commentId') commentId: string,
  ) {
    return this.postsService.deleteComment(postId, commentId, req.user.sub);
  }

  // Delete post
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deletePost(@Param('id') id: string, @Req() req: any) {
    const post = await this.postsService.findById(id);

    // ✅ FIX 2: null check
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    // ✅ FIX 3: author is ObjectId/string, NOT object
    if (post.author.toString() !== req.user.sub && req.user.role !== 'admin') {
      throw new ForbiddenException('Unauthorized');
    }

    return this.postsService.delete(id);
  }

  // Pin post (moderator action)
  @Post(':id/pin')
  @UseGuards(JwtAuthGuard)
  async pinPost(@Param('id') id: string, @Req() req: any) {
    return this.postsService.pinPost(id, req.user.sub, req.body.communityId);
  }

  // Unpin post (moderator action)
  @Post(':id/unpin')
  @UseGuards(JwtAuthGuard)
  async unpinPost(@Param('id') id: string) {
    return this.postsService.unpinPost(id);
  }
}