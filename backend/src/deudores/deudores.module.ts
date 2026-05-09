import { Module } from '@nestjs/common';
import { DeudoresController } from './deudores.controller';
import { DeudoresService } from './deudores.service';
import { Type } from 'class-transformer';
import { FormEntity } from 'src/models/form/form.entity';
import { GruposEntity } from 'src/models/grupos/grupos.entity';
import { DeudoresEntity } from 'src/models/deudores/deudores.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';

@Module({
  imports: [TypeOrmModule.forFeature([DeudoresEntity, GruposEntity, FormEntity])],
  controllers: [DeudoresController],
  providers: [DeudoresService]
})
export class DeudoresModule {}
