import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event, EventStatus } from './schemas/event.schema';

@Injectable()
export class EventsService {
  constructor(@InjectModel(Event.name) private eventModel: Model<Event>) { }

  // Create event
  async create(createEventData: any) {
    const createdEvent = new this.eventModel(createEventData);
    return createdEvent.save();
  }

  // Find all events for a community
  async findByCommunity(communityId: string, status?: EventStatus) {
    const query: any = { communityId };
    if (status) {
      query.status = status;
    }
    return this.eventModel
      .find(query)
      .populate('organizer', 'name email')
      .populate('communityId', 'name')
      .sort({ startDate: 1 });
  }

  // Find all upcoming events by location
  async findByLocation(location: string, status = EventStatus.UPCOMING) {
    return this.eventModel
      .find({ location: { $regex: location, $options: 'i' }, status })
      .populate('organizer', 'name email')
      .populate('communityId', 'name location')
      .sort({ startDate: 1 });
  }

  // Find event by ID
  async findById(id: string) {
    const event = await this.eventModel
      .findById(id)
      .populate('organizer', 'name email')
      .populate('communityId', 'name location')
      .populate('attendees.userId', 'name email');

    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  // Join event
  async joinEvent(eventId: string, userId: string) {
    const event = await this.eventModel.findById(eventId);
    if (!event) {
      throw new NotFoundException('Event not found');
    }

    // Check if already joined
    if (event.attendees.some((a) => a.userId.toString() === userId)) {
      throw new BadRequestException('Already attending');
    }

    // Check capacity
    if (event.maxAttendees && event.attendees.length >= event.maxAttendees) {
      throw new BadRequestException('Event is full');
    }

    event.attendees.push({ userId, joinedAt: new Date() });
    return event.save();
  }

  // Leave event
  async leaveEvent(eventId: string, userId: string) {
    const event = await this.eventModel.findById(eventId);
    if (!event) {
      throw new NotFoundException('Event not found');
    }

    event.attendees = event.attendees.filter((a) => a.userId.toString() !== userId);
    return event.save();
  }

  // Get attendee count
  async getAttendeeCount(eventId: string) {
    const event = await this.eventModel.findById(eventId);
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event.attendees.length;
  }

  // Update event status
  async updateStatus(eventId: string, status: EventStatus, userId: string) {
    const event = await this.eventModel.findById(eventId);
    if (!event) {
      throw new NotFoundException('Event not found');
    }

    // Only organizer can update
    if (event.organizer.toString() !== userId) {
      throw new BadRequestException('Only organizer can update event');
    }

    event.status = status;
    return event.save();
  }

  // Search events
  async search(query: string, location?: string) {
    const searchQuery: any = {
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ],
    };

    if (location) {
      searchQuery.location = { $regex: location, $options: 'i' };
    }

    return this.eventModel
      .find(searchQuery)
      .populate('organizer', 'name email')
      .populate('communityId', 'name location')
      .sort({ startDate: 1 });
  }
}
