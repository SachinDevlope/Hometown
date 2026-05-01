'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { communityService, type Community } from '@/services/communityService';
import Image from 'next/image';
import { FiUsers, FiMapPin } from 'react-icons/fi';

export default function ExplorePage() {
  const { user } = useAuth();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [joiningId, setJoiningId] = useState<number | null>(null);

  useEffect(() => {
    const loadCommunities = async () => {
      try {
        setLoading(true);
        const data = await communityService.getCommunitiesByLocation(
          user?.location || ''
        );
        setCommunities(data);
        setError(null);
      } catch (err) {
        setError('Failed to load communities');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCommunities();
  }, [user?.location]);

  const handleJoinLeave = async (community: Community) => {
    try {
      setJoiningId(community.id);

      if (community.isJoined) {
        await communityService.leaveCommunity(community.id);
      } else {
        await communityService.joinCommunity(community.id);
      }

      setCommunities((prev) =>
        prev.map((c) =>
          c.id === community.id
            ? {
                ...c,
                isJoined: !c.isJoined,
                members: c.isJoined ? c.members - 1 : c.members + 1,
              }
            : c
        )
      );
    } catch (err) {
      console.error('Failed to join/leave community', err);
    } finally {
      setJoiningId(null);
    }
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Explore Communities
        </h1>
        <p className="text-base md:text-lg text-gray-600">
          {user?.location
            ? `Discover communities in ${user.location}`
            : 'Discover communities nearby'}
        </p>
      </div>

      {/* Grid */}
      <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin h-12 w-12 border-b-2 border-emerald-600 rounded-full"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
            {error}
          </div>
        ) : communities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communities.map((community) => (
              <div
                key={community.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48">
                  <Image
                    src={community.image}
                    alt={community.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Category */}
                  <span className="inline-block mb-2 px-2 py-1 bg-emerald-50 text-emerald-600 text-xs rounded-full">
                    {community.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-2">
                    {community.name}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1 text-emerald-600 text-sm mb-2">
                    <FiMapPin size={14} />
                    <span>{community.location}</span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                    {community.description}
                  </p>

                  {/* Members */}
                  <div className="flex items-center gap-2 mb-4 text-gray-600 text-sm">
                    <FiUsers size={14} />
                    <span>{community.members} members</span>
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => handleJoinLeave(community)}
                    disabled={joiningId === community.id}
                    className={`w-full py-2 rounded-lg text-sm font-medium transition ${
                      community.isJoined
                        ? 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {joiningId === community.id
                      ? 'Loading...'
                      : community.isJoined
                      ? 'Joined ✓'
                      : 'Join Community'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-xl font-bold text-gray-800">
              No communities found
            </h2>
            <p className="text-gray-600 mt-2">
              {user?.location
                ? `No communities in ${user.location} yet.`
                : 'Set your location to see communities.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}