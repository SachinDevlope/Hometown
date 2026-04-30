import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Post extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  author!: string;

  @Prop({ required: true })
  content!: string;

  @Prop({ default: null })
  image?: string;

  @Prop({ type: [String], default: [] })
  likes!: string[];

  @Prop({ type: [Object], default: [] })
  comments!: any[];

  @Prop({ default: 0 })
  shares!: number;

  @Prop({ type: Date })
  createdAt?: Date;

  @Prop({ type: Date })
  updatedAt?: Date;
}

export const PostSchema = SchemaFactory.createForClass(Post);
