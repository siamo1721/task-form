import { Task } from 'src/task/entity/task.model';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: string;
  @OneToMany(() => Task, (tasks) => tasks.project)
  tasks: Task;
}
