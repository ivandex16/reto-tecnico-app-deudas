import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  IsISO8601,
} from 'class-validator';
import { DeudaEstado } from '../enums/deuda-estado.enum';

export class CreateDeudaDto {
  @IsNotEmpty()
  @IsString()
  concepto: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  monto: number;

  @IsOptional()
  @IsDateString()
  fechaVencimiento?: String;

  @IsNotEmpty()
  @IsString()
  nombreContraparte: string;

  @IsOptional()
  @IsString()
  notas?: string;

  @IsNotEmpty()
  @IsBoolean()
  esDeudaPropia: boolean;

  @IsOptional()
  @IsEnum(DeudaEstado)
  estado?: DeudaEstado;
}
