import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Board } from '../entities/board.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BoardRepository {
  constructor(
    @InjectRepository(Board) private readonly repository: Repository<Board>,
  ) {}

  async findAll(): Promise<Board[]> {
    return await this.repository.find({
      relations: ['tasks'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(title: string): Promise<Board | null> {
    return await this.repository.findOne({
      where: { title },
      relations: ['tasks'],
    });
  }

  async create(board: Partial<Board>): Promise<Board> {
    const newBoard = this.repository.create(board);
    return await this.repository.save(newBoard);
  }

  async update(title: string, board: Partial<Board>): Promise<Board | null> {
    // Note: This method assumes title is NOT being changed (primary key updates handled in service)
    await this.repository.update(title, board);
    return await this.findOne(title);
  }

  async remove(title: string): Promise<void> {
    await this.repository.delete(title);
  }
}

