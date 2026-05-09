import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { AuthGuard } from './auth/auth.guard';
import { configDB } from './config/database.config';
import { UserEntity } from './models/user/user.entity';
import { FormModule } from './form/form.module';
import { GruposModule } from './grupos/grupos.module';
import { RondasModule } from './rondas/rondas.module';
import { DeudoresModule } from './deudores/deudores.module';
import { PagosModule } from './pagos/pagos.module';
import { ParticipantesModule } from './participantes/participantes.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(configDB),
    TypeOrmModule.forFeature([UserEntity]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secretKey',
      signOptions: {
        expiresIn: '1h',
      },
    }),
    FormModule,
    GruposModule,
    RondasModule,
    DeudoresModule,
    PagosModule,
    ParticipantesModule,
  ],
  controllers: [AppController, AuthController],
  providers: [AppService, AuthService, AuthGuard],
})
export class AppModule {}
