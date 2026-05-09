import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
} from 'typeorm';
import { FormEntity } from '../form/form.entity';



@Entity('rondas')
export class RondasEntity {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  ronda: string = '';

  @Column({ type: 'date' })
  fechaRonda: Date;

  @Column('decimal')
  montoTotal: number;

  @ManyToOne(() => FormEntity, (form: FormEntity) => form.rondas, {
    onDelete: 'CASCADE',
  })
  participante: FormEntity;
}