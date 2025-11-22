import { Column, Entity, PrimaryColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Task } from '../../tasks/entities/task.entity';

@Entity()
export class Board {
  @PrimaryColumn()
  title: string;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ nullable: false })
  createdBy: string;

  @OneToMany(() => Task, (task) => task.board)
  tasks: Task[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

