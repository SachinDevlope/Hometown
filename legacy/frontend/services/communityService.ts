import { MOCK_COMMUNITIES } from '@/lib/mockData';

export interface Community {
  id: number;
  name: string;
  location: string; // City/village - CRITICAL for hyperlocal filtering
  members: number;
  description: string;
  image: string;
  category: string;
  isJoined: boolean;
}

export const communityService = {
  async getCommunities(location?: string): Promise<Community[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 380));

    if (location) {
      // Location-based filtering (Nextdoor-style)
      return MOCK_COMMUNITIES.filter(
        (c) => c.location.toLowerCase() === location.toLowerCase()
      );
    }

    return MOCK_COMMUNITIES;
  },

  async getCommunityById(id: number): Promise<Community | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 280));
    return MOCK_COMMUNITIES.find((community) => community.id === id);
  },

  // Get communities by specific location
  async getCommunitiesByLocation(location: string): Promise<Community[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_COMMUNITIES.filter(
      (c) => c.location.toLowerCase().includes(location.toLowerCase())
    );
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

  async searchCommunities(query: string, location?: string): Promise<Community[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    let results = MOCK_COMMUNITIES.filter(
      (community) =>
        community.name.toLowerCase().includes(query.toLowerCase()) ||
        community.description.toLowerCase().includes(query.toLowerCase())
    );

    if (location) {
      results = results.filter(
        (c) => c.location.toLowerCase() === location.toLowerCase()
      );
    }

    return results;
  },
};
