import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum UserRole {
  USER = 'user',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
}

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true })
  email!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  password!: string;

  @Prop({ required: true })
  location!: string; // city/village name (required for location-based filtering)

  @Prop()
  hometown?: string; // original hometown for display

  @Prop({ default: null })
  avatar?: string;

  @Prop({ default: '' })
  bio?: string;

  @Prop({ enum: UserRole, default: UserRole.USER })
  role!: UserRole;

  @Prop({
    type: [{ communityId: MongooseSchema.Types.ObjectId, joinedAt: Date }],
    default: [],
  })
  joinedCommunities!: Array<{ communityId: string; joinedAt: Date }>;

  @Prop({ type: [String], default: [] })
  moderatedCommunities!: string[];

  @Prop({ type: [String], default: [] })
  followingUsers!: string[];

  @Prop({ type: [String], default: [] })
  followers!: string[];

  @Prop({ default: true })
  isActive!: boolean;

  @Prop({ type: Date })
  createdAt?: Date;

  @Prop({ type: Date })
  updatedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
