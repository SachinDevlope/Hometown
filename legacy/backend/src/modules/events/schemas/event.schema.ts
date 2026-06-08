import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum EventStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Event extends Document {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Community', required: true })
  communityId!: string;

  @Prop({ required: true })
  location!: string; // Specific event location

  @Prop({ type: Date, required: true })
  startDate!: Date;

  @Prop({ type: Date, required: true })
  endDate!: Date;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  organizer!: string;

  @Prop({
    type: [{ userId: MongooseSchema.Types.ObjectId, joinedAt: Date }],
    default: [],
  })
  attendees!: Array<{ userId: string; joinedAt: Date }>;

  @Prop({ default: null })
  image?: string;

  @Prop({ enum: EventStatus, default: EventStatus.UPCOMING })
  status!: EventStatus;

  @Prop({ default: 0 })
  maxAttendees?: number; // 0 = unlimited

  @Prop({ default: '' })
  category?: string; // meetup, workshop, celebration, etc.

  @Prop({ type: Date })
  createdAt?: Date;

  @Prop({ type: Date })
  updatedAt?: Date;
}

export const EventSchema = SchemaFactory.createForClass(Event);
