'use client';

import { useEffect, useState } from 'react';
import { postService, type Post } from '@/services/postService';
import { FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [likingId, setLikingId] = useState<number | null>(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const data = await postService.getPosts();
        setPosts(data);
        setError(null);
      } catch (err) {
        setError('Failed to load posts');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  const handleLike = async (postId: number) => {
    // Prevent double-click and already-liked posts
    if (likedPosts.has(postId) || likingId === postId) return;

    try {
      setLikingId(postId);
      await postService.likePost(postId);

      // Only the UI updates the like count (service does NOT mutate)
      setLikedPosts((prev) => new Set([...prev, postId]));
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1 } : post
        )
      );
    } catch (err) {
      console.error('Failed to like post', err);
    } finally {
      setLikingId(null);
    }
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Welcome to Hometown Hub
        </h1>
        <p className="text-base md:text-lg text-gray-600">Connect with your community, locally</p>
      </div>

      {/* Main Feed */}
      <div className="p-4 md:p-6 lg:p-8 max-w-4xl mx-auto w-full">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
            {error}
          </div>
        ) : posts.length > 0 ? (
          <div className="space-y-4 md:space-y-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-6 hover:shadow-md transition-shadow"
              >
                {/* Post Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm md:text-base font-semibold text-emerald-600">{post.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-semibold text-gray-800 truncate">
                      {post.author}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-500">{post.authorHandle}</p>
                  </div>
                  <span className="text-xs md:text-sm text-gray-500 flex-shrink-0">{post.timestamp}</span>
                </div>

                {/* Post Content */}
                <p className="text-gray-800 mb-4 text-sm md:text-base leading-relaxed">{post.content}</p>

                {/* Post Actions */}
                <div className="flex items-center gap-4 md:gap-6 pt-4 border-t border-gray-100 text-gray-500">
                  <button
                    onClick={() => handleLike(post.id)}
                    disabled={likedPosts.has(post.id) || likingId === post.id}
                    className="flex items-center gap-2 hover:text-emerald-600 transition-colors disabled:opacity-50 text-sm md:text-base"
                  >
                    <FiHeart
                      size={18}
                      fill={likedPosts.has(post.id) ? 'currentColor' : 'none'}
                    />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-emerald-600 transition-colors text-sm md:text-base">
                    <FiMessageCircle size={18} />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-emerald-600 transition-colors text-sm md:text-base">
                    <FiShare2 size={18} />
                    {post.shares > 0 && <span>{post.shares}</span>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">No posts yet</h2>
            <p className="text-gray-600 mt-2 text-sm md:text-base">Be the first to share something!</p>
          </div>
        )}
      </div>
    </div>
  );
}
