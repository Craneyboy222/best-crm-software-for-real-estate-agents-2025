import { BaseEntity, Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class AuditLog extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  action: string;

  @Column('text')
  entity: string;

  @Column('int')
  entityId: number;

  @Column('datetime')
  timestamp: Date;
}
