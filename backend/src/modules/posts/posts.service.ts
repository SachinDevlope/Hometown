import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from './schemas/post.schema';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<Post>) { }

  async create(createPostData: any) {
    const createdPost = new this.postModel(createPostData);
    return createdPost.save();
  }

  // Get all posts (with optional community filter)
  async findAll(communityId?: string) {
    const query: any = {};
    if (communityId) {
      query.communityId = communityId;
    }
    return this.postModel
      .find(query)
      .sort({ createdAt: -1 })
      .populate('author', 'name email avatar')
      .populate('communityId', 'name location');
  }

  // Get posts by community (CRITICAL for location-based feed)
  async findByCommunity(communityId: string) {
    return this.postModel
      .find({ communityId })
      .sort({ isPinned: -1, createdAt: -1 }) // Pinned posts first
      .populate('author', 'name email avatar')
      .populate('communityId', 'name location');
  }

  // Get posts by author
  async findByAuthor(authorId: string) {
    return this.postModel
      .find({ author: authorId })
      .sort({ createdAt: -1 })
      .populate('author', 'name email avatar')
      .populate('communityId', 'name location');
  }

  // Get posts from user's joined communities (for HOME FEED)
  async findForUser(userJoinedCommunities: string[]) {
    if (userJoinedCommunities.length === 0) {
      return [];
    }
    return this.postModel
      .find({ communityId: { $in: userJoinedCommunities } })
      .sort({ isPinned: -1, createdAt: -1 })
      .populate('author', 'name email avatar')
      .populate('communityId', 'name location');
  }

  // Get post by ID
  async findById(id: string) {
    return this.postModel
      .findById(id)
      .populate('author', 'name email avatar')
      .populate('communityId', 'name location')
      .populate('comments.userId', 'name email avatar');
  }

  async update(id: string, updateData: any) {
    return this.postModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .populate('author', 'name email avatar')
      .populate('communityId', 'name location');
  }

  async delete(id: string) {
    return this.postModel.findByIdAndDelete(id);
  }

  // Like post (prevents double-like)
  async likePost(postId: string, userId: string) {
    return this.postModel.findByIdAndUpdate(
      postId,
      { $addToSet: { likes: userId } }, // $addToSet prevents duplicates
      { new: true }
    );
  }

  // Unlike post
  async unlikePost(postId: string, userId: string) {
    return this.postModel.findByIdAndUpdate(
      postId,
      { $pull: { likes: userId } },
      { new: true }
    );
  }

  // Add comment
  async addComment(postId: string, userId: string, text: string) {
    return this.postModel.findByIdAndUpdate(
      postId,
      {
        $push: {
          comments: { userId, text, createdAt: new Date() },
        },
      },
      { new: true }
    );
  }

  // Delete comment
  async deleteComment(postId: string, commentId: string, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    // Only comment author or post author can delete
    const comment = post.comments.find((c) => c._id.toString() === commentId);
    if (comment && (comment.userId.toString() === userId || post.author.toString() === userId)) {
      return this.postModel.findByIdAndUpdate(
        postId,
        { $pull: { comments: { _id: commentId } } },
        { new: true }
      );
    }

    throw new Error('Unauthorized');
  }

  // Pin post (moderator action)
  async pinPost(postId: string, userId: string, communityId: string) {
    // Note: Authorization check should be done in controller
    return this.postModel.findByIdAndUpdate(
      postId,
      { isPinned: true },
      { new: true }
    );
  }

  // Unpin post (moderator action)
  async unpinPost(postId: string) {
    return this.postModel.findByIdAndUpdate(
      postId,
      { isPinned: false },
      { new: true }
    );
  }
}
