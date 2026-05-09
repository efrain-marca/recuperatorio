import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
} from 'typeorm';

import { GruposEntity } from '../grupos/grupos.entity';
import { FormEntity } from '../form/form.entity';

@Entity('deudores')
export class DeudoresEntity {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal')
  montoDeuda: number;

  @ManyToOne(() => FormEntity, (form: FormEntity) => form.deudas, {
    onDelete: 'CASCADE',
  })
  participante: FormEntity;

  @ManyToOne(() => GruposEntity, (grupo) => grupo.deudas, {
    onDelete: 'CASCADE',
  })
  grupo: GruposEntity;
}