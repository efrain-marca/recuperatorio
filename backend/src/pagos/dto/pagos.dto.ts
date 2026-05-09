import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsUUID,
} from 'class-validator';

export class PagosDto {

  @IsNumber()
  @IsNotEmpty()
  monto: number;

  @IsDateString()
  @IsNotEmpty()
  fechaPago: Date;

  @IsUUID()
  @IsNotEmpty()
  participanteId: string;

  @IsUUID()
  @IsNotEmpty()
  grupoId: string;
}