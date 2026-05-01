'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { eventService } from '@/services/eventService';
import { communityService, type Community } from '@/services/communityService';
import { FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';

interface EventForm {
  title: string;
  description: string;
  location: string;
  startDate: string;
  startTime: string;
  endTime: string;
  communityId: number | null;
  maxAttendees: number;
  category: string;
}

export default function CreateEventPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<EventForm>({
    title: '',
    description: '',
    location: user?.location || '',
    startDate: '',
    startTime: '09:00',
    endTime: '17:00',
    communityId: null,
    maxAttendees: 0,
    category: 'Meetup',
  });

  useEffect(() => {
    const loadCommunities = async () => {
      try {
        const data = await communityService.getCommunities(user?.location);
        setCommunities(data.filter((c) => c.isJoined)); // Only show joined communities
      } catch (err) {
        console.error('Failed to load communities', err);
      }
    };
    if (user?.location) {
      loadCommunities();
    }
  }, [user?.location]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'maxAttendees' || name === 'communityId' ? parseInt(value) || (name === 'communityId' ? null : 0) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.description || !form.startDate || !form.communityId) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Combine date and time
      const startDateTime = new Date(`${form.startDate}T${form.startTime}`);
      const endDateTime = new Date(`${form.startDate}T${form.endTime}`);

      await eventService.createEvent({
        title: form.title,
        description: form.description,
        location: form.location || user?.location || 'TBD',
        startDate: startDateTime.toISOString(),
        endDate: endDateTime.toISOString(),
        organizer: user?.name || 'Anonymous',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
        category: form.category,
        maxAttendees: form.maxAttendees,
        communityId: form.communityId,
      });

      router.push('/events');
    } catch (err) {
      setError('Failed to create event. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Create Community Event
        </h1>
        <p className="text-base md:text-lg text-gray-600">Organize and host an event in your community</p>
      </div>

      {/* Form Container */}
      <div className="p-4 md:p-6 lg:p-8 max-w-2xl mx-auto w-full">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 md:p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-semibold text-gray-800 mb-2">
                Event Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g., Community Cleanup Drive"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                maxLength={100}
              />
              <p className="text-xs text-gray-500 mt-1">{form.title.length}/100</p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-gray-800 mb-2">
                Event Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe what your event is about, what to expect, and what to bring..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 resize-none"
                rows={5}
                maxLength={500}
              />
              <p className="text-xs text-gray-500 mt-1">{form.description.length}/500</p>
            </div>

            {/* Community Selection */}
            <div>
              <label htmlFor="communityId" className="block text-sm font-semibold text-gray-800 mb-2">
                Community *
              </label>
              <select
                id="communityId"
                name="communityId"
                value={form.communityId || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="">Select a community...</option>
                {communities.map((community) => (
                  <option key={community.id} value={community.id}>
                    {community.name}
                  </option>
                ))}
              </select>
              {communities.length === 0 && (
                <p className="text-xs text-red-600 mt-1">Join a community first to create an event</p>
              )}
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-semibold text-gray-800 mb-2">
                Event Location *
              </label>
              <div className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
                <FiMapPin size={18} className="text-gray-500" />
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Enter event location"
                  className="flex-1 bg-transparent focus:outline-none"
                />
              </div>
            </div>

            {/* Date */}
            <div>
              <label htmlFor="startDate" className="block text-sm font-semibold text-gray-800 mb-2">
                Event Date *
              </label>
              <div className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg">
                <FiCalendar size={18} className="text-gray-500" />
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  className="flex-1 bg-transparent focus:outline-none"
                />
              </div>
            </div>

            {/* Times */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="startTime" className="block text-sm font-semibold text-gray-800 mb-2">
                  Start Time *
                </label>
                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label htmlFor="endTime" className="block text-sm font-semibold text-gray-800 mb-2">
                  End Time *
                </label>
                <input
                  type="time"
                  id="endTime"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-gray-800 mb-2">
                Event Category
              </label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option>Meetup</option>
                <option>Workshop</option>
                <option>Celebration</option>
                <option>Market</option>
                <option>Cleanup</option>
                <option>Sports</option>
                <option>Food</option>
                <option>Other</option>
              </select>
            </div>

            {/* Max Attendees */}
            <div>
              <label htmlFor="maxAttendees" className="block text-sm font-semibold text-gray-800 mb-2">
                Max Attendees (0 = unlimited)
              </label>
              <div className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg">
                <FiUsers size={18} className="text-gray-500" />
                <input
                  type="number"
                  id="maxAttendees"
                  name="maxAttendees"
                  value={form.maxAttendees}
                  onChange={handleChange}
                  min="0"
                  className="flex-1 bg-transparent focus:outline-none"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={loading || communities.length === 0}
                className="flex-1 bg-emerald-600 text-white font-semibold py-3 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Event'}
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
