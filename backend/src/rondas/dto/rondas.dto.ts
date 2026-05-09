import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
} from 'class-validator';

export class RondasDto {

  @IsString()
  @IsNotEmpty()
  ronda: string;

  @IsDateString()
  @IsNotEmpty()
  fechaRonda: Date;

  @IsNumber()
  @IsNotEmpty()
  montoTotal: number;

  @IsUUID()
  @IsNotEmpty()
  participanteId: string;
}