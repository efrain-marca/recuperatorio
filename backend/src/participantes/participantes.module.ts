import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParticipantesController } from './participantes.controller';
import { ParticipantesService } from './participantes.service';
import { FormEntity } from 'src/models/form/form.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FormEntity])],
  controllers: [ParticipantesController],
  providers: [ParticipantesService],
})
export class ParticipantesModule {}