import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { UserEntity } from '../user/user.entity';
import { DeudoresEntity } from '../deudores/deudores.entity';
import { PagosEntity } from '../pagos/pagos.entity';
import { RondasEntity } from '../rondas/rondas.entity';

@Entity('forms')
export class FormEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string = '';
  
  @Column()
  apellido: string = '';

  @Column({ nullable: true })
  email?: string;

  @Column({ default: true })
  estado: boolean = true;

  @ManyToOne(() => UserEntity, (user) => user.forms, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  user?: UserEntity;

  @OneToMany(() => DeudoresEntity, (deuda) => deuda.participante)
  deudas: DeudoresEntity[];

  @OneToMany(() => PagosEntity, (pago) => pago.participante)
  pagos: PagosEntity[];

  @OneToMany(() => RondasEntity, (ronda) => ronda.participante)
  rondas: RondasEntity[];
}