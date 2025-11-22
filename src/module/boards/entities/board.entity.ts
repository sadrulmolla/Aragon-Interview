import { Column, Entity, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Board {
  @PrimaryColumn()
  title: string;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ nullable: false })
  createdBy: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

