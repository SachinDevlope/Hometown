import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { CommunitiesService } from './communities.service';
import { JwtAuthGuard } from '@/guards/jwt-auth.guard';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) { }

  // Create community
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createCommunityDto: any, @Req() req: any) {
    const communityData = {
      ...createCommunityDto,
      creator: req.user.sub,
      members: [{ userId: req.user.sub, joinedAt: new Date() }],
      isActive: true,
    };
    return this.communitiesService.create(communityData);
  }

  // Get all communities (with optional location filter)
  @Get()
  async findAll() {
    return this.communitiesService.findAll();
  }

  // Get communities by location
  @Get('location/:location')
  async findByLocation(@Param('location') location: string) {
    return this.communitiesService.findByLocation(location);
  }

  // Get community by ID
  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.communitiesService.findById(id);
  }

  // Join community
  @UseGuards(JwtAuthGuard)
  @Post(':id/join')
  async joinCommunity(@Param('id') id: string, @Req() req: any) {
    return this.communitiesService.joinCommunity(id, req.user.sub);
  }

  // Leave community
  @UseGuards(JwtAuthGuard)
  @Post(':id/leave')
  async leaveCommunity(@Param('id') id: string, @Req() req: any) {
    return this.communitiesService.leaveCommunity(id, req.user.sub);
  }

  // Search communities
  @Get('search/:query')
  async search(@Param('query') query: string) {
    return this.communitiesService.search(query);
  }
}
