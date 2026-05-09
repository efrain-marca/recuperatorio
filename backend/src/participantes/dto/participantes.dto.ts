import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class ParticipantesDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nombre: string = '';

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  apellido: string = '';

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsBoolean()
  @IsOptional()
  estado?: boolean = true;

  @IsUUID()
  @IsOptional()
  userId?: string;
}
