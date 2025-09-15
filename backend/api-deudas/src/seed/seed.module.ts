import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { AuthModule } from '../auth/auth.module';
import { DeudasModule } from '../deudas/deudas.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../auth/entities/user.entity';
import { Deuda } from '../deudas/entities/deuda.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Deuda]), AuthModule, DeudasModule],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule {}
