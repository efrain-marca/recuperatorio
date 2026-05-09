import { Module } from '@nestjs/common';
import { GruposController } from './grupos.controller';
import { GruposService } from './grupos.service';
import { Type } from 'class-transformer';
import { GruposEntity } from 'src/models/grupos/grupos.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';

@Module({
  imports: [TypeOrmModule.forFeature([GruposEntity])],
  controllers: [GruposController],
  providers: [GruposService]
})
export class GruposModule {}
