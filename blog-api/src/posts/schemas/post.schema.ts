import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema'; // adjust path to your User schema

export type PostDocument = Post & Document;

@Schema()
export class Comment {
  @Prop()
  userId: string;

  @Prop()
  username: string;

  @Prop()
  text: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

const CommentSchema = SchemaFactory.createForClass(Comment);

@Schema()
export class Post {
  @Prop()
  title: string;

  @Prop()
  content: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  authorId: Types.ObjectId; // changed to ObjectId reference

  @Prop([String])
  tags: string[];

  @Prop({ type: [CommentSchema] })
  comments: Comment[];

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const PostSchema = SchemaFactory.createForClass(Post);
