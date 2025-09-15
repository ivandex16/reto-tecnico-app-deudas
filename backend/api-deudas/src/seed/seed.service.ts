import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../auth/entities/user.entity';
import { Deuda } from '../deudas/entities/deuda.entity';
import { DeudaEstado } from '../deudas/enums/deuda-estado.enum';
import * as bcrypt from 'bcrypt';
import { initialUsers, adminUser } from './data/users.data';
import { initialDeudas } from './data/deudas.data';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Deuda)
    private readonly deudaRepository: Repository<Deuda>,
  ) {}

  async runSeed() {
    // Clean the database
    await this.deleteAllData();

    // Create test users
    const users = await this.createTestUsers();

    // Create test debts for each user
    await this.createTestDebts(users);

    return {
      message: 'Seed executed successfully',
    };
  }

  private async deleteAllData() {
    try {
      // First delete all debts
      await this.deudaRepository
        .createQueryBuilder()
        .delete()
        .from(Deuda)
        .execute();

      // Then delete all users
      await this.userRepository
        .createQueryBuilder()
        .delete()
        .from(User)
        .execute();
    } catch (error) {
      console.error('Error deleting data:', error);
      throw error;
    }
  }

  private async createTestUsers() {
    const users: User[] = [];

    // Create regular users
    for (const userData of initialUsers) {
      const user = this.userRepository.create({
        email: userData.email,
        password: bcrypt.hashSync(userData.password, 10),
        fullName: userData.nombre,
        roles: userData.roles,
      });

      users.push(await this.userRepository.save(user));
    }

    // Create admin user
    const admin = this.userRepository.create({
      email: adminUser.email,
      password: bcrypt.hashSync(adminUser.password, 10),
      fullName: adminUser.nombre,
      roles: adminUser.roles,
    });

    users.push(await this.userRepository.save(admin));

    return users;
  }

  private async createTestDebts(users: User[]) {
    const debts: Deuda[] = [];

    // Filtrar solo usuarios con rol 'user'
    const regularUsers = users.filter((user) => user.roles.includes('user'));

    // Crear un mapa de usuarios por email para búsqueda rápida
    const userMap = new Map<string, User>();
    regularUsers.forEach((user) => userMap.set(user.email, user));

    // Crear cada deuda y asignarla al usuario correspondiente
    for (const deudaData of initialDeudas) {
      const user = userMap.get(deudaData.userEmail);
      if (!user || !user.roles.includes('user')) continue; // Skip if user not found or is not a regular user

      const debt = this.deudaRepository.create({
        concepto: deudaData.concepto,
        monto: deudaData.monto,
        fechaCreacion: new Date(),
        fechaVencimiento: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 días desde ahora
        estado: DeudaEstado.PENDIENTE,
        esDeudaPropia: deudaData.esDeudaPropia,
        nombreContraparte: deudaData.nombreContraparte,
        usuario: user,
        notas: deudaData.notas,
      });

      await this.deudaRepository.save(debt);
      debts.push(debt);
    }

    return debts;
  }
}
