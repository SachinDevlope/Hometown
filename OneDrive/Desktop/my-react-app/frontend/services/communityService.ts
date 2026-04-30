import { MOCK_COMMUNITIES } from '@/lib/mockData';

export interface Community {
  id: number;
  name: string;
  members: number;
  description: string;
  image: string;
  category: string;
  isJoined: boolean;
}

export const communityService = {
  async getCommunities(): Promise<Community[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 380));
    return MOCK_COMMUNITIES;
  },

  async getCommunityById(id: number): Promise<Community | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 280));
    return MOCK_COMMUNITIES.find((community) => community.id === id);
  },

  async joinCommunity(communityId: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const community = MOCK_COMMUNITIES.find((c) => c.id === communityId);
    if (community) {
      community.isJoined = true;
      community.members += 1;
    }
  },

  async leaveCommunity(communityId: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const community = MOCK_COMMUNITIES.find((c) => c.id === communityId);
    if (community) {
      community.isJoined = false;
      community.members -= 1;
    }
  },

  async searchCommunities(query: string): Promise<Community[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return MOCK_COMMUNITIES.filter(
      (community) =>
        community.name.toLowerCase().includes(query.toLowerCase()) ||
        community.description.toLowerCase().includes(query.toLowerCase())
    );
  },
};
