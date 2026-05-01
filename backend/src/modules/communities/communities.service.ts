import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Community } from './schemas/community.schema';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private communityModel: Model<Community>,
  ) {}

  // Create community
  async create(createCommunityData: any) {
    const createdCommunity = new this.communityModel(createCommunityData);
    return createdCommunity.save();
  }

  // Find all communities, optionally filtered by location
  async findAll(location?: string) {
    const query: Record<string, any> = { isActive: true };

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    return this.communityModel
      .find(query)
      .populate('creator', 'name email')
      .sort({ createdAt: -1 });
  }

  // Find communities by location (CRITICAL for hyperlocal)
  async findByLocation(location: string) {
    return this.communityModel
      .find({
        location: { $regex: location, $options: 'i' },
        isActive: true,
      })
      .populate('creator', 'name email')
      .populate('moderators', 'name email');
  }

  // Find by ID
  async findById(id: string) {
    const community = await this.communityModel
      .findById(id)
      .populate('creator', 'name email')
      .populate('moderators', 'name email')
      .populate('members.userId', 'name email');

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  // Join community
  async joinCommunity(communityId: string, userId: string) {
    const community = await this.communityModel.findById(communityId);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    // Check if already joined
    if (community.members.some((m: any) => m.userId.toString() === userId)) {
      throw new BadRequestException('Already a member');
    }

    community.members.push({ userId, joinedAt: new Date() });
    return community.save();
  }

  // Leave community
  async leaveCommunity(communityId: string, userId: string) {
    const community = await this.communityModel.findById(communityId);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    community.members = community.members.filter(
      (m: any) => m.userId.toString() !== userId,
    );

    return community.save();
  }

  // Add moderator
  async addModerator(
    communityId: string,
    userId: string,
    requestingUserId: string,
  ) {
    const community = await this.communityModel.findById(communityId);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    // Only creator can add moderators
    if (community.creator.toString() !== requestingUserId) {
      throw new BadRequestException('Only creator can add moderators');
    }

    if (!community.moderators.includes(userId)) {
      community.moderators.push(userId);
    }

    return community.save();
  }

  // Remove post from community (moderator action)
  async removePost(
    communityId: string,
    postId: string,
    userId: string,
  ) {
    const community = await this.communityModel.findById(communityId);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    // Check if user is moderator or creator
    const isModerator = community.moderators.includes(userId);
    const isCreator = community.creator.toString() === userId;

    if (!isModerator && !isCreator) {
      throw new BadRequestException('Insufficient permissions');
    }

    // Actual post removal handled elsewhere
    return { success: true };
  }

  // Get member count
  async getMemberCount(communityId: string) {
    const community = await this.communityModel.findById(communityId);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community.members.length;
  }

  // Search communities
  async search(query: string, location?: string) {
    const searchQuery: Record<string, any> = {
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ],
      isActive: true,
    };

    if (location) {
      searchQuery.location = { $regex: location, $options: 'i' };
    }

    return this.communityModel
      .find(searchQuery)
      .populate('creator', 'name email');
  }
}