import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type userDocument = HydratedDocument<user>;

@Schema()
export class user {
  @Prop()
  name: string;

  @Prop()
  email: string;

  @Prop()
  password: string;

  @Prop({ enum: ['admin', 'teacher', 'student'] })
  role: string;

  @Prop()
  avatar: string;
}

export const UserSchema = SchemaFactory.createForClass(user);
