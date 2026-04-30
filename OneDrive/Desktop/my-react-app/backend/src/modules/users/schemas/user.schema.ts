import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true })
  email!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  password!: string;

  @Prop()
  hometown?: string;

  @Prop({ default: null })
  avatar?: string;

  @Prop({ default: '' })
  bio?: string;

  @Prop({ type: [String], default: [] })
  communities!: string[];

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
