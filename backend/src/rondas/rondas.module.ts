import { Module } from '@nestjs/common';
import { RondasController } from './rondas.controller';
import { RondasService } from './rondas.service';
import { Type } from 'class-transformer';
import { RondasEntity } from 'src/models/rondas/rondas.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';

@Module({
  imports: [TypeOrmModule.forFeature([RondasEntity])],
  controllers: [RondasController],
  providers: [RondasService]
})
export class RondasModule {}
