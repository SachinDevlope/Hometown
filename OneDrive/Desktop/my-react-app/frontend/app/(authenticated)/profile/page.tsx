'use client';

import { useAuth } from '@/hooks/useAuth';
import { FiMail, FiMapPin, FiEdit2, FiLogOut } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleEditClick = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Profile
        </h1>
        <p className="text-base md:text-lg text-gray-600">Manage your account and settings</p>
      </div>

      {/* Profile Content */}
      <div className="p-4 md:p-6 lg:p-8 max-w-2xl mx-auto w-full">
        {/* Profile Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-8">
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 truncate">{user?.name}</h2>
              <p className="text-gray-600 mt-1 text-sm md:text-base">
                @{user?.name?.toLowerCase().replace(/\s+/g, '') || 'user'}
              </p>
            </div>
            <button
              onClick={handleEditClick}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium text-sm md:text-base whitespace-nowrap"
            >
              <FiEdit2 size={18} />
              <span>Edit</span>
            </button>
          </div>

          {/* Profile Information */}
          <div className="space-y-6 mb-8">
            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="p-2 md:p-3 bg-emerald-50 rounded-lg flex-shrink-0">
                <FiMail size={20} className="text-emerald-600" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-xs md:text-sm font-medium text-gray-600 mb-1">
                  Email Address
                </label>
                <p className="text-base md:text-lg text-gray-800 break-all">{user?.email}</p>
              </div>
            </div>

            {/* Hometown */}
            {user?.hometown && (
              <div className="flex items-start gap-4">
                <div className="p-2 md:p-3 bg-emerald-50 rounded-lg flex-shrink-0">
                  <FiMapPin size={20} className="text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <label className="block text-xs md:text-sm font-medium text-gray-600 mb-1">
                    Hometown
                  </label>
                  <p className="text-base md:text-lg text-gray-800">{user.hometown}</p>
                </div>
              </div>
            )}
          </div>

          {/* Stats Section */}
          <div className="my-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4 md:mb-6">Activity</h3>
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              <div className="p-4 md:p-6 bg-emerald-50 rounded-lg text-center">
                <p className="text-2xl md:text-3xl font-bold text-emerald-600">0</p>
                <p className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2">Posts</p>
              </div>
              <div className="p-4 md:p-6 bg-emerald-50 rounded-lg text-center">
                <p className="text-2xl md:text-3xl font-bold text-emerald-600">1</p>
                <p className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2">Communities</p>
              </div>
              <div className="p-4 md:p-6 bg-emerald-50 rounded-lg text-center">
                <p className="text-2xl md:text-3xl font-bold text-emerald-600">0</p>
                <p className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2">Followers</p>
              </div>
            </div>
          </div>

          {/* Logout Section */}
          <div className="pt-8 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium text-sm md:text-base"
            >
              <FiLogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
