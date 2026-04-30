'use client';

import { useEffect, useState } from 'react';
import { communityService, type Community } from '@/services/communityService';
import Image from 'next/image';
import { FiUsers } from 'react-icons/fi';

export default function ExplorePage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [joiningId, setJoiningId] = useState<number | null>(null);

  useEffect(() => {
    const loadCommunities = async () => {
      try {
        setLoading(true);
        const data = await communityService.getCommunities();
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
  }, []);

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
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Explore Communities
        </h1>
        <p className="text-base md:text-lg text-gray-600">Discover communities and connect with people nearby</p>
      </div>

      {/* Communities Grid */}
      <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
            {error}
          </div>
        ) : communities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {communities.map((community) => (
              <div
                key={community.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-40 md:h-48 bg-gradient-to-br from-emerald-50 to-emerald-100 overflow-hidden">
                  <Image
                    src={community.image}
                    alt={community.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Content Container */}
                <div className="p-4 md:p-6 flex flex-col flex-1">
                  {/* Category Badge */}
                  <div className="mb-2">
                    <span className="inline-block px-2 py-1 bg-emerald-50 text-emerald-600 text-xs font-medium rounded-full">
                      {community.category}
                    </span>
                  </div>

                  {/* Title and Description */}
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 line-clamp-2">
                    {community.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                    {community.description}
                  </p>

                  {/* Members and Button */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <FiUsers size={16} />
                      <span className="font-medium">{community.members.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={() => handleJoinLeave(community)}
                      disabled={joiningId === community.id}
                      className={`px-3 md:px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${community.isJoined
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                    >
                      {joiningId === community.id
                        ? 'Loading...'
                        : community.isJoined
                          ? 'Leave'
                          : 'Join'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">No communities yet</h2>
            <p className="text-gray-600 mt-2 text-sm md:text-base">Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
