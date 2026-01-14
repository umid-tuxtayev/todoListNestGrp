import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ versionKey: false, timestamps: true })
@ObjectType()
export class Todo extends Document {
  @Field(() => ID)
  id: string;

  @Prop({ required: true })
  @Field(() => String)
  title: string;

  @Prop({ default: false })
  @Field(() => Boolean!)
  completed: boolean;
}

export const TodoSchema = SchemaFactory.createForClass(Todo);
