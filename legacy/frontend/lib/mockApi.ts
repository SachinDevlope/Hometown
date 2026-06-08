// This file maintains backward compatibility
// Import from service layer for all new code

import { communityService } from '@/services/communityService';
import { postService } from '@/services/postService';

export const getCommunities = () => communityService.getCommunities();
export const getPosts = () => postService.getPosts();
