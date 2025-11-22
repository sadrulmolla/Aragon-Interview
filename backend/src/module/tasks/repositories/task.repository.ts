import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from '../entities/task.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectRepository(Task) private readonly repository: Repository<Task>,
  ) {}

  async findAll(): Promise<Task[]> {
    return await this.repository.find({
      relations: ['board'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByBoardTitle(boardTitle: string): Promise<Task[]> {
    return await this.repository.find({
      where: { boardTitle },
      relations: ['board'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Task | null> {
    return await this.repository.findOne({
      where: { id },
      relations: ['board'],
    });
  }

  async create(task: Partial<Task>): Promise<Task> {
    const newTask = this.repository.create(task);
    return await this.repository.save(newTask);
  }

  async update(id: number, task: Partial<Task>): Promise<Task | null> {
    await this.repository.update(id, task);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}

