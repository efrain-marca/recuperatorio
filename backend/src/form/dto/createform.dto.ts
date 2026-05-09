import { IsBoolean, IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength, Min } from 'class-validator';

export class CreateFormDto {

  @IsUUID()
  @IsOptional() 
  @IsNotEmpty()
  id?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nombre: string= '';
  
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  apellido: string= '';

  @IsUUID()
  @IsNotEmpty()
  userId: string;
}