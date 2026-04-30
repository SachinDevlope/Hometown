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
}

export const postService = {
  async getPosts(): Promise<Post[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 350));
    return MOCK_POSTS;
  },

  async getPostById(id: number): Promise<Post | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return MOCK_POSTS.find((post) => post.id === id);
  },

  async createPost(content: string): Promise<Post> {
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
    };
    MOCK_POSTS.unshift(newPost);
    return newPost;
  },

  async likePost(postId: number): Promise<void> {
    // Simulate API delay (service does NOT mutate - UI is responsible for state)
    await new Promise((resolve) => setTimeout(resolve, 200));
  },
};
