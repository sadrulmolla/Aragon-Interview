import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';

@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Post()
  create(@Body() createBoardDto: CreateBoardDto) {
    return this.boardsService.create(createBoardDto);
  }

  @Get()
  findAll() {
    return this.boardsService.findAll();
  }

  @Get(':title')
  findOne(@Param('title') title: string) {
    return this.boardsService.findOne(title);
  }

  @Patch(':title')
  update(@Param('title') title: string, @Body() updateBoardDto: UpdateBoardDto) {
    return this.boardsService.update(title, updateBoardDto);
  }

  @Delete(':title')
  remove(@Param('title') title: string) {
    return this.boardsService.remove(title);
  }
}

