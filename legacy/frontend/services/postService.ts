import { MOCK_POSTS } from '@/lib/mockData';

export interface Post {
  id: number;
  author: string;
  avatar: string;
  authorHandle: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  communityId?: number;
  location?: string;
  type?: 'text' | 'announcement' | 'event';
}

// Maintain a separate tracking store to prevent double-likes
const likedPostsStore: Map<number, Set<string>> = new Map();

export const postService = {
  async getPosts(communityId?: number, userJoinedCommunities?: number[]): Promise<Post[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 350));

    if (userJoinedCommunities && userJoinedCommunities.length > 0) {
      // User feed: only posts from their joined communities
      return MOCK_POSTS.filter((post) => userJoinedCommunities.includes(post.communityId || 0));
    }

    if (communityId) {
      // Community feed: only posts from this community
      return MOCK_POSTS.filter((post) => post.communityId === communityId);
    }

    return MOCK_POSTS;
  },

  async getPostById(id: number): Promise<Post | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return MOCK_POSTS.find((post) => post.id === id);
  },

  async createPost(content: string, communityId: number, location: string): Promise<Post> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const newPost: Post = {
      id: MOCK_POSTS.length + 1,
      author: "Your Name",
      avatar: "YN",
      authorHandle: "@yourhandle",
      content,
      likes: 0,
      comments: 0,
      shares: 0,
      timestamp: "now",
      communityId,
      location,
      type: 'text',
    };
    MOCK_POSTS.unshift(newPost);
    return newPost;
  },

  async likePost(postId: number, userId: string = 'current-user'): Promise<boolean> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Initialize set for this post if needed
    if (!likedPostsStore.has(postId)) {
      likedPostsStore.set(postId, new Set());
    }

    const likedUsers = likedPostsStore.get(postId)!;

    // Check if user already liked
    if (likedUsers.has(userId)) {
      return false; // Already liked
    }

    // Add user to liked set
    likedUsers.add(userId);
    return true; // Like successful
  },

  async unlikePost(postId: number, userId: string = 'current-user'): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 200));

    if (!likedPostsStore.has(postId)) {
      return false;
    }

    const likedUsers = likedPostsStore.get(postId)!;

    if (!likedUsers.has(userId)) {
      return false; // Not liked
    }

    likedUsers.delete(userId);
    return true;
  },

  // Check if user has liked a post
  isLikedByUser(postId: number, userId: string = 'current-user'): boolean {
    if (!likedPostsStore.has(postId)) {
      return false;
    }
    return likedPostsStore.get(postId)!.has(userId);
  },

  // Get like count from store (for accurate tracking)
  getLikeCount(postId: number): number {
    if (!likedPostsStore.has(postId)) {
      return 0;
    }
    return likedPostsStore.get(postId)!.size;
  },
};
