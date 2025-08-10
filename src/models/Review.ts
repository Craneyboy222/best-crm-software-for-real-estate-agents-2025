import { BaseEntity, Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Review extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user)
  user: User;

  @ManyToOne(() => Product, product => product)
  product: Product;

  @Column('text')
  comment: string;

  @Column('int')
  rating: number;
}
