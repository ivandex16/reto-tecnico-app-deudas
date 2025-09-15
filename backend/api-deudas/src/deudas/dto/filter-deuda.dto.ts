import { IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { DeudaEstado } from '../enums/deuda-estado.enum';
import { TransformToBoolean } from 'src/common/decorators/transform-to-boolean.decorator';

export class FilterDeudaDto {
  @IsOptional()
  @IsEnum(DeudaEstado)
  estado?: DeudaEstado;

  @IsOptional()
  @IsBoolean()
  @TransformToBoolean()
  esDeudaPropia?: boolean;
}
