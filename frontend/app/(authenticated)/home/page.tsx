'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { postService, type Post } from '@/services/postService';
import { FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';

export default function Home() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [likingId, setLikingId] = useState<number | null>(null);

  // Simulated joined communities (in real app, this comes from user profile)
  const userJoinedCommunities = [1, 2]; // User is in communities 1 & 2

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        // Load only posts from joined communities (location-based feed)
        const data = await postService.getPosts(undefined, userJoinedCommunities);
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
      const success = await postService.likePost(postId, user?.id || 'guest');

      if (success) {
        // Only the UI updates the like count
        setLikedPosts((prev) => new Set([...prev, postId]));
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
          )
        );
      }
    } catch (err) {
      console.error('Failed to like post', err);
    } finally {
      setLikingId(null);
    }
  };

  const handleUnlike = async (postId: number) => {
    if (!likedPosts.has(postId)) return;

    try {
      const success = await postService.unlikePost(postId, user?.id || 'guest');
      if (success) {
        setLikedPosts((prev) => {
          const newSet = new Set(prev);
          newSet.delete(postId);
          return newSet;
        });
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, likes: Math.max(0, post.likes - 1) } : post
          )
        );
      }
    } catch (err) {
      console.error('Failed to unlike post', err);
    }
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Welcome to Hometown Hub
        </h1>
        <p className="text-base md:text-lg text-gray-600">
          {user?.location ? `Connect with your community in ${user.location}` : 'Connect with your community, locally'}
        </p>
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
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs md:text-sm text-gray-500">{post.timestamp}</span>
                    {post.location && (
                      <p className="text-xs text-emerald-600 font-medium">{post.location}</p>
                    )}
                  </div>
                </div>

                {/* Post Type Badge */}
                {post.type && (
                  <div className="mb-3">
                    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${post.type === 'announcement'
                        ? 'bg-red-100 text-red-700'
                        : post.type === 'event'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                      {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                    </span>
                  </div>
                )}

                {/* Post Content */}
                <p className="text-gray-800 mb-4 text-sm md:text-base leading-relaxed">{post.content}</p>

                {/* Post Actions */}
                <div className="flex items-center gap-4 md:gap-6 pt-4 border-t border-gray-100 text-gray-500">
                  <button
                    onClick={() =>
                      likedPosts.has(post.id) ? handleUnlike(post.id) : handleLike(post.id)
                    }
                    disabled={likingId === post.id}
                    className="flex items-center gap-2 hover:text-emerald-600 transition-colors disabled:opacity-50 text-sm md:text-base"
                  >
                    <FiHeart
                      size={18}
                      fill={likedPosts.has(post.id) ? 'currentColor' : 'none'}
                      color={likedPosts.has(post.id) ? '#059669' : 'currentColor'}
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
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">No posts in your communities yet</h2>
            <p className="text-gray-600 mt-2 text-sm md:text-base">Join more communities or check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
}
