import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Project } from '../../project/entity/project.model';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  description: string;
  @Column()
  startDate: string;
  @Column()
  endDate: string;
  @Column()
  timeSpent: string;
  @Column()
  taskLink: string;
  @Column({ default: 'Не списано' })
  status: string;
  @ManyToOne(() => Project, (project) => project.tasks, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId' })
  project: Project;
}
