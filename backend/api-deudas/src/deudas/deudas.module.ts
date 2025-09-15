import { Module } from '@nestjs/common';
import { DeudasService } from './deudas.service';
import { DeudasController } from './deudas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Deuda } from './entities/deuda.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Deuda]), AuthModule],
  controllers: [DeudasController],
  providers: [DeudasService],
})
export class DeudasModule {}
