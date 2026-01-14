import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateTodoInput } from './dto/update-todo.input';
import { Todo } from './entities/todo.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { CreateTodoInput } from './dto/create-todo.input';

@Injectable()
export class TodosService {
  constructor(@InjectModel('Todo') private todoModel: Model<Todo>) { }
  async create(createTodoInput: CreateTodoInput) {
    let todo = await this.todoModel.create(createTodoInput);
    return {
      ...todo.toObject(),
      message: 'Todo created successfully',
      status: 201
    }
  }

  async findAll() {
    return await this.todoModel.find()
  }

  async findOne(id: string) {
    let findTodo = await this.todoModel.findById({ _id: id })
    if (!findTodo) throw new NotFoundException('Todos not found');
    return findTodo;
  }

  async update(id: string, updateTodoInput: UpdateTodoInput) {
    const updatedTodo = await this.todoModel.findByIdAndUpdate(
      id,
      updateTodoInput,
      { new: true }
    );

    if (!updatedTodo) throw new NotFoundException('Todo not found');

    return updatedTodo;
  }


  async remove(id: string) {
    let removeTodo = await this.todoModel.findByIdAndDelete(id)
    if (!removeTodo) throw new NotFoundException('Todos not found');
    return removeTodo;
  }
}
