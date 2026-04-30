'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { postService } from '@/services/postService';
import { FiX, FiCheck } from 'react-icons/fi';

export default function CreatePostPage() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      setError(null);
      await postService.createPost(content);
      setContent('');
      router.push('/home');
    } catch (err) {
      setError('Failed to create post. Please try again.');
      console.error(err);
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/home');
  };

  const charCount = content.length;
  const maxChars = 500;

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Create Post
        </h1>
        <p className="text-base md:text-lg text-gray-600">Share your thoughts with your community</p>
      </div>

      {/* Form */}
      <div className="p-4 md:p-6 lg:p-8 max-w-2xl mx-auto w-full">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 text-sm md:text-base">
                {error}
              </div>
            )}

            {/* Textarea */}
            <div>
              <label htmlFor="content" className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                What's on your mind?
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value.slice(0, maxChars))}
                placeholder="Share your thoughts, ideas, or updates with the community..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent resize-none text-sm md:text-base"
                rows={6}
                required
              />
              <div className="mt-2 flex justify-between">
                <span className="text-xs md:text-sm text-gray-500">
                  {charCount}/{maxChars} characters
                </span>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 font-medium text-sm md:text-base"
              >
                <FiX size={18} />
                <span className="hidden sm:inline">Cancel</span>
              </button>
              <button
                type="submit"
                disabled={loading || !content.trim()}
                className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm md:text-base"
              >
                <FiCheck size={18} />
                <span className="hidden sm:inline">{loading ? 'Posting...' : 'Post'}</span>
                <span className="sm:hidden">{loading ? '...' : 'Post'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
