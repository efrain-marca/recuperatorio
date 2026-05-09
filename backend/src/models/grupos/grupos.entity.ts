import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';
import { PagosEntity } from '../pagos/pagos.entity';
import { DeudoresEntity } from '../deudores/deudores.entity';

@Entity('grupos')
export class GruposEntity {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string = '';

  @Column({ nullable: true })
  descripcion?: string;

  @Column('decimal')
  montoAporte: number;

  @Column()
  cantidadParticipantes: number;

  @Column({ type: 'date' })
  fechaInicio: Date;

  @Column({ type: 'date' })
  fechaFin: Date;

  @Column({ default: true })
  estado: boolean = true;

  @OneToMany(() => PagosEntity, (pago) => pago.grupo)
  pagos: PagosEntity[];

  @OneToMany(() => DeudoresEntity, (deuda) => deuda.grupo)
  deudas: DeudoresEntity[];
}