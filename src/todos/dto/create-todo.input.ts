import { InputType, Field, ObjectType, Int } from '@nestjs/graphql';

@InputType()
export class CreateTodoInput {
  @Field(() => String)
  title: string
  @Field(() => Boolean, { nullable: true })
  completed: boolean;
}
