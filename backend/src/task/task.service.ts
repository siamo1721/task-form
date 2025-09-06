import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entity/task.model';
import { Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { Project } from 'src/project/entity/project.model';
import { ChangeStatusDto } from './dto/change-status.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
  ) {}

  async addTask(dto: CreateTaskDto) {
    const project = await this.projectRepository.findOne({
      where: { id: dto.project.id },
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    const task = this.taskRepository.create({
      ...dto,
      project,
    });

    return await this.taskRepository.save(task);
  }

  getAllTasks() {
    return this.taskRepository.find({
      relations: ['project'],
    });
  }

  async changeStatus(dtos: ChangeStatusDto[]) {
    const updatedTasks: Task[] = [];
      for (const dto of dtos) {
        const task = await this.taskRepository.findOne({
          where: { id: dto.id },
        });
        if (!task) {
          throw new NotFoundException('Task not found');
        }
        task.status = dto.status;
        const updated = await this.taskRepository.save(task);
        updatedTasks.push(updated);
      }
    return updatedTasks;
  }
}
