import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosResolver } from './todos.resolver';
import { MongooseModule } from '@nestjs/mongoose';
import { TodoSchema } from './entities/todo.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{name: 'Todo', schema: TodoSchema}])
  ],
  providers: [TodosResolver, TodosService],
})
export class TodosModule {}
