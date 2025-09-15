import { Test, TestingModule } from '@nestjs/testing';
import { DeudasService } from './deudas.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DeudaEstado } from './enums/deuda-estado.enum';
import { Repository } from 'typeorm';

// Mock de la entidad Deuda
jest.mock('./entities/deuda.entity', () => {
  class MockDeuda {
    id: number;
    concepto: string;
    monto: number;
    fechaCreacion: Date;
    fechaVencimiento: Date;
    estado: DeudaEstado;
    esDeudaPropia: boolean;
    nombreContraparte: string;
    notas?: string;
    usuario: any;
    isActive: boolean;
  }
  return { Deuda: MockDeuda };
});

import { Deuda } from './entities/deuda.entity';

// Mock de la entidad User
class MockUser {
  id: string;
  email: string;
}

// Mock de la entidad Deuda
class MockDeuda {
  id: number;
  concepto: string;
  monto: number;
  fechaVencimiento: Date;
  estado: DeudaEstado;
  esDeudaPropia: boolean;
  nombreContraparte: string;
  notas?: string;
  usuario: MockUser;
}

describe('DeudasService', () => {
  let service: DeudasService;
  let repository: Repository<Deuda>;

  const mockDeudaRepository = {
    count: jest.fn(),
    createQueryBuilder: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeudasService,
        {
          provide: getRepositoryToken(Deuda),
          useValue: mockDeudaRepository,
        },
      ],
    }).compile();

    service = module.get<DeudasService>(DeudasService);
    repository = module.get<Repository<Deuda>>(getRepositoryToken(Deuda));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getDeudaStats', () => {
    const userId = 'test-user-id';
    const mockQueryBuilder = {
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getRawOne: jest.fn(),
    };

    beforeEach(() => {
      mockDeudaRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);
    });

    it('should return correct stats for user', async () => {
      // Mock repository count calls
      mockDeudaRepository.count
        .mockResolvedValueOnce(5) // totalDeudasPagadas
        .mockResolvedValueOnce(3) // totalDeudasPendientes
        .mockResolvedValueOnce(2) // cantidadDeudasPropias
        .mockResolvedValueOnce(1); // cantidadDeudasAFavor

      // Mock query builder calls
      mockQueryBuilder.getRawOne
        .mockResolvedValueOnce({ total: '1000' }) // montoTotalDeudasPagadas
        .mockResolvedValueOnce({ total: '500' }) // saldoPendientePagar
        .mockResolvedValueOnce({ total: '300' }); // saldoPendienteCobrar

      const result = await service.getDeudaStats(userId);

      // Verify the results
      expect(result).toEqual({
        totalDeudasPagadas: 5,
        montoTotalDeudasPagadas: 1000,
        totalDeudasPendientes: 3,
        saldoPendientePagar: 500,
        saldoPendienteCobrar: 300,
        cantidadDeudasPropias: 2,
        cantidadDeudasAFavor: 1,
      });

      // Verify count calls
      expect(mockDeudaRepository.count).toHaveBeenCalledWith({
        where: {
          usuario: { id: userId },
          estado: DeudaEstado.PAGADA,
        },
      });

      // Verify query builder calls for montoTotalDeudasPagadas
      expect(mockQueryBuilder.select).toHaveBeenCalledWith(
        'COALESCE(SUM(deuda.monto), 0)',
        'total',
      );
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'deuda.usuario = :userId',
        { userId },
      );
      expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
        'deuda.estado = :estado',
        { estado: DeudaEstado.PAGADA },
      );
    });

    it('should handle empty results correctly', async () => {
      // Mock repository count calls to return 0
      mockDeudaRepository.count.mockResolvedValue(0);

      // Mock query builder calls to return 0
      mockQueryBuilder.getRawOne.mockResolvedValue({ total: '0' });

      const result = await service.getDeudaStats(userId);

      // Verify the results are all zero
      expect(result).toEqual({
        totalDeudasPagadas: 0,
        montoTotalDeudasPagadas: 0,
        totalDeudasPendientes: 0,
        saldoPendientePagar: 0,
        saldoPendienteCobrar: 0,
        cantidadDeudasPropias: 0,
        cantidadDeudasAFavor: 0,
      });
    });

    it('should handle database errors', async () => {
      // Mock repository to throw error
      mockDeudaRepository.count.mockRejectedValue(new Error('Database error'));

      // Verify that the service throws the error
      await expect(service.getDeudaStats(userId)).rejects.toThrow(
        'Database error',
      );
    });
  });

  describe('update', () => {
    const mockDeuda = {
      id: 1,
      estado: DeudaEstado.PAGADA,
      usuario: { id: 'test-user-id' },
    };

    beforeEach(() => {
      mockDeudaRepository.findOne = jest.fn();
    });

    it('should not allow updates to paid debts', async () => {
      mockDeudaRepository.findOne.mockResolvedValue(mockDeuda);

      await expect(
        service.update(1, { notas: 'Nueva nota' }, 'test-user-id'),
      ).rejects.toThrow('No se puede modificar una deuda que ya está pagada');

      expect(mockDeudaRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1, usuario: { id: 'test-user-id' } },
      });
    });
  });
});
