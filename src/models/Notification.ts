import { BaseEntity, Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Notification extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user)
  user: User;

  @Column('text')
  message: string;

  @Column('boolean')
  isRead: boolean;

  @Column('datetime')
  timestamp: Date;
}
