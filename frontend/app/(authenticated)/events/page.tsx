'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { eventService, type Event } from '@/services/eventService';
import Link from 'next/link';
import { FiCalendar, FiMapPin, FiUsers, FiArrowRight } from 'react-icons/fi';

export default function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'interested'>('upcoming');
  const [attendingIds, setAttendingIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        const data = await eventService.getEvents();
        setEvents(data);
        setError(null);
      } catch (err) {
        setError('Failed to load events');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadEvents();
  }, []);

  const handleJoinEvent = async (event: Event) => {
    try {
      if (attendingIds.has(event.id)) {
        await eventService.leaveEvent(event.id);
        setAttendingIds((prev) => {
          const newSet = new Set(prev);
          newSet.delete(event.id);
          return newSet;
        });
      } else {
        await eventService.joinEvent(event.id);
        setAttendingIds((prev) => new Set([...prev, event.id]));
      }
    } catch (err) {
      console.error('Failed to join/leave event', err);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const filteredEvents = events.filter((event) => {
    if (filter === 'interested') {
      return attendingIds.has(event.id);
    }
    return true;
  });

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto flex justify-between items-start">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              Community Events
            </h1>
            <p className="text-base md:text-lg text-gray-600">
              Discover and join events in your community
            </p>
          </div>
          <Link
            href="/create-event"
            className="bg-emerald-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors text-sm md:text-base"
          >
            Create Event
          </Link>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6">
        <div className="max-w-6xl mx-auto flex gap-4">
          {(['all', 'upcoming', 'interested'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${filter === f
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Events Container */}
      <div className="p-4 md:p-6 lg:p-8 max-w-6xl mx-auto w-full">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
            {error}
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="space-y-4">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                  {/* Date Badge */}
                  <div className="flex-shrink-0 bg-emerald-50 rounded-lg p-4 text-center w-full md:w-24">
                    <div className="text-2xl font-bold text-emerald-600">
                      {new Date(event.startDate).getDate()}
                    </div>
                    <div className="text-sm text-emerald-600 font-medium">
                      {new Date(event.startDate).toLocaleDateString('en-US', { month: 'short' })}
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="flex-1 min-w-0">
                    {/* Title and Category */}
                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-2">
                        {event.category}
                      </span>
                      <h3 className="text-lg md:text-xl font-bold text-gray-800 line-clamp-2">
                        {event.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {event.description}
                    </p>

                    {/* Event Meta */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <FiCalendar size={16} className="text-gray-400" />
                        <span>
                          {formatTime(event.startDate)} - {formatTime(event.endDate)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiMapPin size={16} className="text-gray-400" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiUsers size={16} className="text-gray-400" />
                        <span>
                          {event.attendees}{event.maxAttendees ? ` / ${event.maxAttendees}` : ''} attending
                        </span>
                      </div>
                    </div>

                    {/* Organizer */}
                    <div className="text-xs text-gray-500">
                      By <span className="font-medium">{event.organizer}</span>
                    </div>
                  </div>

                  {/* Join Button */}
                  <div className="flex-shrink-0 flex flex-col gap-2">
                    <button
                      onClick={() => handleJoinEvent(event)}
                      className={`px-6 py-2 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap ${attendingIds.has(event.id)
                          ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                    >
                      {attendingIds.has(event.id) ? 'Attending ✓' : 'Join Event'}
                    </button>
                    <Link
                      href={`/events/${event.id}`}
                      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors text-center flex items-center justify-center gap-1 whitespace-nowrap"
                    >
                      View <FiArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">
              {filter === 'interested' ? 'No events saved yet' : 'No upcoming events'}
            </h2>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              {filter === 'interested'
                ? 'Join events to see them here'
                : 'Check back soon or create one!'}
            </p>
            {filter !== 'interested' && (
              <Link
                href="/create-event"
                className="inline-block mt-4 bg-emerald-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Create Event
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
