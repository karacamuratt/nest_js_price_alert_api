import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('alerts')
export class Alert {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column()
  symbol: string;

  @Column('float')
  targetPrice: number;

  @Column()
  condition: string;

  @Column({ default: false })
  isTriggered: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
