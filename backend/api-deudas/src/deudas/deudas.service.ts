import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateDeudaDto } from './dto/create-deuda.dto';
import { UpdateDeudaDto } from './dto/update-deuda.dto';
import { FilterDeudaDto } from './dto/filter-deuda.dto';
import { DeudaStatsResponseDto } from './dto/deuda-stats-response.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Deuda } from './entities/deuda.entity';
import { Repository } from 'typeorm';
import { DeudaEstado } from './enums/deuda-estado.enum';
import { CacheService } from '../common/cache/cache.service';

@Injectable()
export class DeudasService {
  private readonly logger = new Logger('DeudasService');
  private readonly CACHE_TTL = 300; // 5 minutes

  constructor(
    private readonly cacheService: CacheService,
    // Inyectar el repositorio de Deuda
    @InjectRepository(Deuda)
    private readonly deudaRepository: Repository<Deuda>,
  ) {}

  async create(createDeudaDto: CreateDeudaDto, userId: string) {
    try {
      // Crear la deuda con todos los campos necesarios
      const newDeuda = this.deudaRepository.create({
        concepto: createDeudaDto.concepto,
        monto: createDeudaDto.monto,
        fechaVencimiento: createDeudaDto.fechaVencimiento,
        estado: DeudaEstado.PENDIENTE,
        esDeudaPropia: createDeudaDto.esDeudaPropia,
        nombreContraparte: createDeudaDto.nombreContraparte,
        notas: createDeudaDto.notas,
        usuario: { id: userId }, // El usuario que registra la deuda
      });

      // Guardar la deuda en la base de datos
      await this.deudaRepository.save(newDeuda);

      return newDeuda;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll(userId: string, filters?: FilterDeudaDto) {
    try {
      // Generar clave de caché basada en los parámetros
      const cacheKey = this.cacheService.generateKey(
        'deudas',
        userId,
        filters ? JSON.stringify(filters) : 'all',
      );

      // Intentar obtener del caché
      const cachedResult = await this.cacheService.get(cacheKey);
      if (cachedResult) {
        this.logger.log(`Cache hit for ${cacheKey}`);
        return cachedResult;
      }

      // Construir el objeto de consulta base
      const queryBuilder = this.deudaRepository
        .createQueryBuilder('deuda')
        .where('deuda.usuario = :userId', { userId });

      // Aplicar filtros si existen
      if (filters) {
        if (filters.estado) {
          queryBuilder.andWhere('deuda.estado = :estado', {
            estado: filters.estado,
          });
        }

        if (typeof filters.esDeudaPropia === 'boolean') {
          queryBuilder.andWhere('deuda.esDeudaPropia = :esDeudaPropia', {
            esDeudaPropia: filters.esDeudaPropia,
          });
        }
      }

      // Ordenar por fecha de creación (más recientes primero)
      queryBuilder.orderBy('deuda.fechaCreacion', 'DESC');

      // Ejecutar la consulta
      const deudas = await queryBuilder.getMany();

      // Añadir totales
      const totales = {
        cantidadDeudas: deudas.length,
        montoTotal: deudas.reduce((sum, deuda) => sum + Number(deuda.monto), 0),
      };

      const result = {
        deudas,
        totales,
      };

      // Guardar en caché
      await this.cacheService.set(cacheKey, result, { ttl: this.CACHE_TTL });
      this.logger.log(`Cache miss for ${cacheKey}, saved to cache`);

      return result;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findOne(id: number, userId: string) {
    // Intentar obtener del caché
    const cacheKey = this.cacheService.generateKey(
      'deuda',
      id.toString(),
      userId,
    );
    const cachedDeuda = await this.cacheService.get<Deuda>(cacheKey);

    if (cachedDeuda) {
      this.logger.log(`Cache hit for deuda ${id}`);
      return cachedDeuda;
    }

    const deuda = await this.deudaRepository.findOne({
      where: { id, usuario: { id: userId } },
    });

    if (deuda) {
      // Guardar en caché
      await this.cacheService.set(cacheKey, deuda, { ttl: this.CACHE_TTL });
      this.logger.log(`Cache miss for deuda ${id}, saved to cache`);
    }

    return deuda;
  }

  async update(id: number, updateDeudaDto: UpdateDeudaDto, userId: string) {
    const deuda = await this.findOne(id, userId);
    if (!deuda) throw new NotFoundException(`Deuda with id ${id} not found`);

    // Validar si la deuda ya está pagada
    if (deuda.estado === DeudaEstado.PAGADA) {
      throw new BadRequestException(
        'No se puede modificar una deuda que ya está pagada',
      );
    }

    // Actualizar los campos de la deuda
    this.deudaRepository.merge(deuda, updateDeudaDto);
    await this.deudaRepository.save(deuda);
    return deuda;
  }

  async remove(id: number, userId: string) {
    const deuda = await this.findOne(id, userId);
    if (!deuda) throw new NotFoundException(`Deuda with id ${id} not found`);

    await this.deudaRepository.remove(deuda);
    return { message: `Deuda with id ${id} removed` };
  }

  private handleDBExceptions(error: any) {
    // Maneja errores de clave duplicada (código 23505 de Postgres)
    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }

    // Registra el error y lanza una excepción genérica de servidor
    this.logger.error(error);
    throw new InternalServerErrorException(
      'Unexpected error, check de server logs!',
    );
  }

  private isValidUUID(uuid: string): boolean {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
  }

  async getDeudaStats(userId: string): Promise<DeudaStatsResponseDto> {
    const [
      totalDeudasPagadas,
      montoTotalDeudasPagadas,
      totalDeudasPendientes,
      saldoPendientePagar,
      saldoPendienteCobrar,
      cantidadDeudasPropias,
      cantidadDeudasAFavor,
    ] = await Promise.all([
      // Total de deudas pagadas
      this.deudaRepository.count({
        where: {
          usuario: { id: userId },
          estado: DeudaEstado.PAGADA,
        },
      }),
      // Monto total de deudas pagadas
      this.deudaRepository
        .createQueryBuilder('deuda')
        .select('COALESCE(SUM(deuda.monto), 0)', 'total')
        .where('deuda.usuario = :userId', { userId })
        .andWhere('deuda.estado = :estado', { estado: DeudaEstado.PAGADA })
        .getRawOne()
        .then((result) => Number(result.total)),
      // Total de deudas pendientes
      this.deudaRepository.count({
        where: {
          usuario: { id: userId },
          estado: DeudaEstado.PENDIENTE,
        },
      }),
      // Saldo pendiente por pagar (deudas propias pendientes)
      this.deudaRepository
        .createQueryBuilder('deuda')
        .select('COALESCE(SUM(deuda.monto), 0)', 'total')
        .where('deuda.usuario = :userId', { userId })
        .andWhere('deuda.estado = :estado', { estado: DeudaEstado.PENDIENTE })
        .andWhere('deuda.esDeudaPropia = :esDeudaPropia', {
          esDeudaPropia: true,
        })
        .getRawOne()
        .then((result) => Number(result.total)),
      // Saldo pendiente por cobrar (deudas a favor pendientes)
      this.deudaRepository
        .createQueryBuilder('deuda')
        .select('COALESCE(SUM(deuda.monto), 0)', 'total')
        .where('deuda.usuario = :userId', { userId })
        .andWhere('deuda.estado = :estado', { estado: DeudaEstado.PENDIENTE })
        .andWhere('deuda.esDeudaPropia = :esDeudaPropia', {
          esDeudaPropia: false,
        })
        .getRawOne()
        .then((result) => Number(result.total)),
      // Cantidad de deudas propias
      this.deudaRepository.count({
        where: {
          usuario: { id: userId },
          esDeudaPropia: true,
        },
      }),
      // Cantidad de deudas a favor
      this.deudaRepository.count({
        where: {
          usuario: { id: userId },
          esDeudaPropia: false,
        },
      }),
    ]);

    return {
      totalDeudasPagadas,
      montoTotalDeudasPagadas,
      totalDeudasPendientes,
      saldoPendientePagar,
      saldoPendienteCobrar,
      cantidadDeudasPropias,
      cantidadDeudasAFavor,
    };
  }
}
