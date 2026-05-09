import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
} from 'typeorm';
import { FormEntity } from '../form/form.entity';
import { GruposEntity } from '../grupos/grupos.entity';



@Entity('pagos')
export class PagosEntity {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal')
  monto: number;

  @Column({ type: 'date' })
  fechaPago: Date;

  @ManyToOne(() => FormEntity, (form: FormEntity) => form.pagos, {
    onDelete: 'CASCADE',
  })
  participante: FormEntity;

  @ManyToOne(() => GruposEntity, (grupo) => grupo.pagos, {
    onDelete: 'CASCADE',
  })
  grupo: GruposEntity;
}