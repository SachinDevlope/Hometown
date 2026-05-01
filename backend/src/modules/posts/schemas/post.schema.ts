import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum PostType {
  TEXT = 'text',
  ANNOUNCEMENT = 'announcement',
  EVENT = 'event',
}

@Schema({ timestamps: true })
export class Post extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  author!: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Community', required: true })
  communityId!: string; // Location-based filtering

  @Prop({ required: true })
  content!: string;

  @Prop({ default: null })
  image?: string;

  @Prop({ enum: PostType, default: PostType.TEXT })
  postType!: PostType;

  @Prop({ default: null })
  location?: string; // City/village for hyperlocal relevance

  @Prop({ type: [String], default: [] })
  likes!: string[]; // User IDs who liked

  @Prop({
    type: [
      {
        userId: MongooseSchema.Types.ObjectId,
        text: String,
        createdAt: Date,
      },
    ],
    default: [],
  })
  comments!: any[];

  @Prop({ default: 0 })
  shares!: number;

  @Prop({ default: false })
  isPinned!: boolean; // For moderator-pinned announcements

  @Prop({ type: Date })
  createdAt?: Date;

  @Prop({ type: Date })
  updatedAt?: Date;
}

export const PostSchema = SchemaFactory.createForClass(Post);
