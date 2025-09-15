import { PartialType } from '@nestjs/mapped-types';
import { CreateDeudaDto } from './create-deuda.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { DeudaEstado } from '../enums/deuda-estado.enum';

export class UpdateDeudaDto extends PartialType(CreateDeudaDto) {
  @IsOptional()
  @IsEnum(DeudaEstado)
  estado?: DeudaEstado;
}
