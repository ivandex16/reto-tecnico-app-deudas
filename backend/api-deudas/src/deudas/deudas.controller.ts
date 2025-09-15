import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { DeudasService } from './deudas.service';
import { CreateDeudaDto } from './dto/create-deuda.dto';
import { UpdateDeudaDto } from './dto/update-deuda.dto';
import { FilterDeudaDto } from './dto/filter-deuda.dto';
import { DeudaEstado } from './enums/deuda-estado.enum';
import { Auth, GetUser } from 'src/auth/decorator';

@Controller('debts')
export class DeudasController {
  constructor(private readonly deudasService: DeudasService) {}

  @Post('create')
  @Auth()
  create(
    @Body() createDeudaDto: CreateDeudaDto,
    @GetUser('id') userId: string,
  ) {
    return this.deudasService.create(createDeudaDto, userId);
  }

  @Get()
  @Auth()
  findAll(
    @GetUser('id') userId: string,
    @Query('estado') estado?: DeudaEstado,
    @Query('esDeudaPropia') esDeudaPropia?: boolean,
  ) {
    const filters: FilterDeudaDto = {};
    if (estado) filters.estado = estado;
    if (esDeudaPropia !== undefined)
      filters.esDeudaPropia = esDeudaPropia as boolean;

    return this.deudasService.findAll(userId, filters);
  }

  @Get('stats')
  @Auth()
  getStats(@GetUser('id') userId: string) {
    return this.deudasService.getDeudaStats(userId);
  }

  @Get(':id')
  @Auth()
  findOne(@Param('id') id: string, @GetUser('id') userId: string) {
    return this.deudasService.findOne(+id, userId);
  }

  @Patch(':id')
  @Auth()
  update(
    @Param('id') id: string,
    @Body() updateDeudaDto: UpdateDeudaDto,
    @GetUser('id') userId: string,
  ) {
    return this.deudasService.update(+id, updateDeudaDto, userId);
  }

  @Delete(':id')
  @Auth()
  remove(@Param('id') id: string, @GetUser('id') userId: string) {
    return this.deudasService.remove(+id, userId);
  }
}
