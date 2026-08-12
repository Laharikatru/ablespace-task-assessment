import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from './entities/task.entity';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasksService.create(dto);
  }

  // GET /api/tasks?ownerId=xxx&status=todo
  @Get()
  findAll(@Query('ownerId') ownerId: string, @Query('status') status?: TaskStatus) {
    return this.tasksService.findAll(ownerId, status);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('ownerId') ownerId: string) {
    return this.tasksService.findOne(id, ownerId);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Query('ownerId') ownerId: string,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.tasksService.update(id, ownerId, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string, @Query('ownerId') ownerId: string) {
    return this.tasksService.remove(id, ownerId);
  }
}
