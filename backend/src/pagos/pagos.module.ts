import { Module } from '@nestjs/common';
import { PagosController } from './pagos.controller';
import { PagosService } from './pagos.service';
import { PagosEntity } from 'src/models/pagos/pagos.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';

@Module({
  imports: [TypeOrmModule.forFeature([PagosEntity])],
  controllers: [PagosController],
  providers: [PagosService]
})
export class PagosModule {}
