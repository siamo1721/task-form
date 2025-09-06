import {
  Body,
  Controller,
  Post,
  Get,
  Patch,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';

import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { ChangeStatusDto } from './dto/change-status.dto';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @UsePipes(new ValidationPipe())
  @Post()
  addTask(@Body() dto: CreateTaskDto) {
    return this.taskService.addTask(dto);
  }

  @Get()
  getAllTasks() {
    return this.taskService.getAllTasks();
  }

  @UsePipes(new ValidationPipe())
  @Patch()
  changeStatus(@Body() dto: ChangeStatusDto[]) {
    return this.taskService.changeStatus(dto);
  }
}
