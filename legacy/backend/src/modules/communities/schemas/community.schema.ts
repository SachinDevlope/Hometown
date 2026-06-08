import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum CommunityCategory {
  GENERAL = 'general',
  NEIGHBORHOOD = 'neighborhood',
  EVENTS = 'events',
  DISCUSSIONS = 'discussions',
  LOCAL_BUSINESS = 'local_business',
  CULTURE = 'culture',
  SAFETY = 'safety',
  SUPPORT = 'support',
}

@Schema({ timestamps: true })
export class Community extends Document {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  location!: string; // city/village name (CRITICAL for hyperlocal filtering)

  @Prop({ required: true })
  description!: string;

  @Prop({ default: null })
  image?: string;

  @Prop({
    type: [{ userId: MongooseSchema.Types.ObjectId, joinedAt: Date }],
    default: [],
  })
  members!: Array<{ userId: string; joinedAt: Date }>;

  @Prop({ type: [String], default: [] })
  moderators!: string[]; // User IDs

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  creator!: string;

  @Prop({ enum: CommunityCategory, default: CommunityCategory.GENERAL })
  category!: CommunityCategory;

  @Prop({ default: '' })
  rules?: string;

  @Prop({ default: false })
  isActive!: boolean;

  @Prop({ type: Date })
  createdAt?: Date;

  @Prop({ type: Date })
  updatedAt?: Date;
}

export const CommunitySchema = SchemaFactory.createForClass(Community);
