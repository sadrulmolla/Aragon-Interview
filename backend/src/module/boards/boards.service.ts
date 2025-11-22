import { Injectable, NotFoundException, InternalServerErrorException, ConflictException, HttpException } from '@nestjs/common';
import { BoardRepository } from './repositories/board.repository';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { Board } from './entities/board.entity';

@Injectable()
export class BoardsService {
  constructor(private readonly boardRepository: BoardRepository) {}

  async create(createBoardDto: CreateBoardDto): Promise<Board> {
    try {
      return await this.boardRepository.create(createBoardDto);
    } catch (err) {
      console.log('Error in creating board', err);
      if (err.code === '23505' || err.message?.includes('duplicate key') || err.message?.includes('UNIQUE constraint')) {
        throw new ConflictException(`Board with title "${createBoardDto.title}" already exists`);
      }
      throw new HttpException(err.message, err.statusCode);
    }
  }

  async findAll(): Promise<Board[]> {
    try {
      return await this.boardRepository.findAll();
    } catch (err) {
      console.log('Error in fetching boards from db', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async findOne(title: string): Promise<Board> {
    try {
      const board = await this.boardRepository.findOne(title);
      if (!board) {
        throw new NotFoundException(`Board with title "${title}" not found`);
      }
      return board;
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw err;
      }
      console.log('Error in fetching board from db', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async update(title: string, updateBoardDto: UpdateBoardDto): Promise<Board> {
    try {
      const board = await this.boardRepository.findOne(title);
      if (!board) {
        throw new NotFoundException(`Board with title "${title}" not found`);
      }
      
      // If title is being updated, we need to handle it specially since it's the primary key
      if (updateBoardDto.title && updateBoardDto.title !== title) {
        // Check if new title already exists
        const existingBoard = await this.boardRepository.findOne(updateBoardDto.title);
        if (existingBoard) {
          throw new ConflictException(`Board with title "${updateBoardDto.title}" already exists`);
        }
        
        // Create new board with updated title and delete old one
        const updatedBoard = await this.boardRepository.create({
          ...board,
          ...updateBoardDto,
          title: updateBoardDto.title,
        });
        await this.boardRepository.remove(title);
        return updatedBoard;
      }
      
      // Update without changing title
      const updatedBoard = await this.boardRepository.update(title, updateBoardDto);
      if (!updatedBoard) {
        throw new NotFoundException(`Board with title "${title}" not found after update`);
      }
      return updatedBoard;
    } catch (err) {
      if (err instanceof NotFoundException || err instanceof ConflictException) {
        throw err;
      }
      if (err.code === '23505' || err.message?.includes('duplicate key') || err.message?.includes('UNIQUE constraint')) {
        throw new ConflictException(`Board with title "${updateBoardDto.title}" already exists`);
      }
      console.log('Error in updating board', err);
      throw new InternalServerErrorException(err.message);
    }
  }

  async remove(title: string): Promise<void> {
    try {
      const board = await this.boardRepository.findOne(title);
      if (!board) {
        throw new NotFoundException(`Board with title "${title}" not found`);
      }
      await this.boardRepository.remove(title);
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw err;
      }
      console.log('Error in deleting board', err);
      throw new InternalServerErrorException(err.message);
    }
  }
}

