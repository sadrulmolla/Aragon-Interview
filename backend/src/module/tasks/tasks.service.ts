import { Injectable, NotFoundException, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { TaskRepository } from './repositories/task.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';
import { TaskStatus } from '../../common/enums/task-status.enum';
import { BoardsService } from '../boards/boards.service';

@Injectable()
export class TasksService {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly boardsService: BoardsService,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      // Verify board exists
      await this.boardsService.findOne(createTaskDto.boardTitle);
      
      const task = {
        ...createTaskDto,
        status: createTaskDto.status || TaskStatus.TODO,
      };
      return await this.taskRepository.create(task);
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw new BadRequestException(`Board with title "${createTaskDto.boardTitle}" does not exist`);
      }
      console.log('Error in creating task', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async findAll(): Promise<Task[]> {
    try {
      return await this.taskRepository.findAll();
    } catch (err) {
      console.log('Error in fetching tasks from db', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async findByBoardTitle(boardTitle: string): Promise<Task[]> {
    try {
      // Verify board exists
      await this.boardsService.findOne(boardTitle);
      return await this.taskRepository.findByBoardTitle(boardTitle);
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw err;
      }
      console.log('Error in fetching tasks from db', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async findOne(id: number): Promise<Task> {
    try {
      const task = await this.taskRepository.findOne(id);
      if (!task) {
        throw new NotFoundException(`Task with ID ${id} not found`);
      }
      return task;
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw err;
      }
      console.log('Error in fetching task from db', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    try {
      const task = await this.taskRepository.findOne(id);
      if (!task) {
        throw new NotFoundException(`Task with ID ${id} not found`);
      }

      // If boardTitle is being updated, verify the new board exists
      if (updateTaskDto.boardTitle && updateTaskDto.boardTitle !== task.boardTitle) {
        await this.boardsService.findOne(updateTaskDto.boardTitle);
      }

      const updatedTask = await this.taskRepository.update(id, updateTaskDto);
      if (!updatedTask) {
        throw new NotFoundException(`Task with ID ${id} not found after update`);
      }
      return updatedTask;
    } catch (err) {
      if (err instanceof NotFoundException || err instanceof BadRequestException) {
        throw err;
      }
      console.log('Error in updating task', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const task = await this.taskRepository.findOne(id);
      if (!task) {
        throw new NotFoundException(`Task with ID ${id} not found`);
      }
      await this.taskRepository.remove(id);
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw err;
      }
      console.log('Error in deleting task', err);
      throw new InternalServerErrorException(err.message);
    }
  }
}

