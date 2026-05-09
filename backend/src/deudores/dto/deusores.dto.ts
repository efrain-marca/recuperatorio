import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';

export class DeudoresDto {

  @IsNumber()
  @IsNotEmpty()
  montoDeuda: number;

  @IsUUID()
  @IsNotEmpty()
  participanteId: string= '';

  @IsUUID()
  @IsNotEmpty()
  grupoId: string= '';
}