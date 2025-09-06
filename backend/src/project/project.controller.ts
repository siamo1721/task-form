import {
  Body,
  Controller,
  Get,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';

@Controller('project')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}
  @UsePipes(new ValidationPipe())
  @Post()
  addProject(@Body() dto: CreateProjectDto) {
    return this.projectService.addProject(dto);
  }
  @Get()
  getAllProjects() {
    return this.projectService.getAllProjects();
  }
}
