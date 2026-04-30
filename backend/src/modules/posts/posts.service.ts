import { Injectable } from '@nestjs/common';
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

  async findAll() {
    return this.postModel.find().sort({ createdAt: -1 }).populate('author');
  }

  async findById(id: string) {
    return this.postModel.findById(id).populate('author');
  }

  async findByAuthor(authorId: string) {
    return this.postModel.find({ author: authorId }).sort({ createdAt: -1 });
  }

  async update(id: string, updateData: any) {
    return this.postModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id: string) {
    return this.postModel.findByIdAndDelete(id);
  }

  async likePost(postId: string, userId: string) {
    return this.postModel.findByIdAndUpdate(
      postId,
      { $addToSet: { likes: userId } },
      { new: true },
    );
  }

  async unlikePost(postId: string, userId: string) {
    return this.postModel.findByIdAndUpdate(
      postId,
      { $pull: { likes: userId } },
      { new: true },
    );
  }
}
