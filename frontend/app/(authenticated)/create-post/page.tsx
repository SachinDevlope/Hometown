'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { postService } from '@/services/postService';
import { useAuth } from '@/hooks/useAuth';
import { FiX, FiSend } from 'react-icons/fi';

export default function CreatePostPage() {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const maxChars = 500;
  const charCount = content.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      await postService.createPost(content);
      router.push('/home');
    } catch (err) {
      setError('Failed to create post. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">
              Create Post
            </h2>
            <button
              type="button"
              onClick={() => router.push('/home')}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex gap-4 px-6 py-5">
            {/* Avatar */}
            <div className="h-10 w-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-semibold">
              {user?.name?.charAt(0) || 'U'}
            </div>

            {/* Input */}
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800 mb-1">
                {user?.name || 'User'}
              </p>

              <textarea
                value={content}
                onChange={(e) =>
                  setContent(e.target.value.slice(0, maxChars))
                }
                placeholder="What's happening in your community?"
                className="w-full text-gray-700 text-base placeholder-gray-400 focus:outline-none resize-none"
                rows={5}
                autoFocus
              />

              {/* Error */}
              {error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50">
            {/* Character Count */}
            <span
              className={`text-sm ${
                charCount > maxChars * 0.9
                  ? 'text-red-500'
                  : 'text-gray-500'
              }`}
            >
              {charCount}/{maxChars}
            </span>

            {/* Actions */}
            <button
              type="submit"
              disabled={loading || !content.trim()}
              className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-full hover:bg-emerald-700 disabled:opacity-50"
            >
              <FiSend size={16} />
              {loading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}