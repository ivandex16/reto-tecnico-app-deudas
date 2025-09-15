import { User } from 'src/auth/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { DeudaEstado } from '../enums/deuda-estado.enum';

@Entity()
export class Deuda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  concepto: string;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fechaCreacion: Date;

  @Column({ type: 'timestamp', nullable: true })
  fechaVencimiento: Date;

  @Column({ type: 'enum', enum: DeudaEstado, default: DeudaEstado.PENDIENTE })
  estado: DeudaEstado;

  @Column({ default: true })
  esDeudaPropia: boolean; // true = debo yo, false = me deben

  @Column()
  nombreContraparte: string; // Nombre de la persona (acreedor o deudor según esDeudaPropia)

  @ManyToOne(() => User)
  usuario: User; // El usuario que registra la deuda

  @Column({ nullable: true })
  notas: string;
}
