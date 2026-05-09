import { FormEntity } from 'src/models/form/form.entity';
import { UserEntity } from '../models/user/user.entity';
import { DeudoresEntity } from 'src/models/deudores/deudores.entity';
import { GruposEntity } from 'src/models/grupos/grupos.entity';
import { PagosEntity } from 'src/models/pagos/pagos.entity';
import { RondasEntity } from 'src/models/rondas/rondas.entity';

export const configDB = {
  type: (process.env.DATABASE_TYPE as 'mysql') || 'mysql',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '3306', 10),
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || '123456',
  database: process.env.DATABASE_NAME || 'recupertorio_examen',
  entities: [ UserEntity, DeudoresEntity, FormEntity, GruposEntity, PagosEntity, RondasEntity ],
  synchronize: true, // en desarrollo permite crear tablas automáticamente
  // false en producción, usar migraciones
};
