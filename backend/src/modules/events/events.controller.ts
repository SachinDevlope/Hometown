import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { EventsService } from './events.service';
import { JwtAuthGuard } from '@/guards/jwt-auth.guard';
import { EventStatus } from './schemas/event.schema';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) { }

  // Create event
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createEventDto: any, @Req() req: any) {
    const eventData = {
      ...createEventDto,
      organizer: req.user.sub,
      attendees: [{ userId: req.user.sub, joinedAt: new Date() }],
    };
    return this.eventsService.create(eventData);
  }

  // Get events by community
  @Get('community/:communityId')
  async findByCommunity(@Param('communityId') communityId: string) {
    return this.eventsService.findByCommunity(communityId);
  }

  // Get events by location
  @Get('location/:location')
  async findByLocation(@Param('location') location: string) {
    return this.eventsService.findByLocation(location);
  }

  // Get event by ID
  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.eventsService.findById(id);
  }

  // Join event
  @UseGuards(JwtAuthGuard)
  @Post(':id/join')
  async joinEvent(@Param('id') id: string, @Req() req: any) {
    return this.eventsService.joinEvent(id, req.user.sub);
  }

  // Leave event
  @UseGuards(JwtAuthGuard)
  @Post(':id/leave')
  async leaveEvent(@Param('id') id: string, @Req() req: any) {
    return this.eventsService.leaveEvent(id, req.user.sub);
  }

  // Search events
  @Get('search/:query')
  async search(@Param('query') query: string) {
    return this.eventsService.search(query);
  }
}
