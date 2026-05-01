import { MOCK_EVENTS } from '@/lib/mockData';

export interface Event {
  id: number;
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  organizer: string;
  attendees: number;
  communityId: number;
  image: string;
  category: string;
  maxAttendees: number;
  isAttending?: boolean;
}

export const eventService = {
  async getEvents(communityId?: number): Promise<Event[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 350));
    if (communityId) {
      return MOCK_EVENTS.filter((e) => e.communityId === communityId);
    }
    return MOCK_EVENTS;
  },

  async getEventById(id: number): Promise<Event | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return MOCK_EVENTS.find((event) => event.id === id);
  },

  async createEvent(eventData: Omit<Event, 'id' | 'attendees'>): Promise<Event> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const newEvent: Event = {
      id: MOCK_EVENTS.length + 1,
      ...eventData,
      attendees: 1, // Organizer auto-attends
      isAttending: true,
    };
    MOCK_EVENTS.push(newEvent);
    return newEvent;
  },

  async joinEvent(eventId: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const event = MOCK_EVENTS.find((e) => e.id === eventId);
    if (event && (!event.maxAttendees || event.attendees < event.maxAttendees)) {
      event.attendees += 1;
    }
  },

  async leaveEvent(eventId: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const event = MOCK_EVENTS.find((e) => e.id === eventId);
    if (event && event.attendees > 0) {
      event.attendees -= 1;
    }
  },

  async searchEvents(query: string): Promise<Event[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_EVENTS.filter(
      (event) =>
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.description.toLowerCase().includes(query.toLowerCase()) ||
        event.location.toLowerCase().includes(query.toLowerCase())
    );
  },
};
