import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) { }

  async create(createUserData: any) {
    const createdUser = new this.userModel(createUserData);
    return createdUser.save();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }

  async findById(id: string) {
    const user = await this.userModel.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findAll() {
    return this.userModel.find({ isActive: true });
  }

  async updateProfile(id: string, updateData: any) {
    return this.userModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async addFollowing(userId: string, followingUserId: string) {
    return this.userModel.findByIdAndUpdate(
      userId,
      { $addToSet: { followingUsers: followingUserId } },
      { new: true },
    );
  }

  async removeFollowing(userId: string, followingUserId: string) {
    return this.userModel.findByIdAndUpdate(
      userId,
      { $pull: { followingUsers: followingUserId } },
      { new: true },
    );
  }

  async delete(id: string) {
    return this.userModel.findByIdAndUpdate(id, { isActive: false }, { new: true });
  }
}
