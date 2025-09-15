import { Deuda } from 'src/deudas/entities/deuda.entity';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text', {
    unique: true,
  })
  email: string;

  @Column('text', {
    select: false, // Do not select password by default
  })
  password: string;

  @Column('text')
  fullName: string;

  @Column('bool', {
    default: true,
  })
  isActive: boolean;

  @Column('text', {
    array: true,
    default: ['user'],
  })
  roles: string[];

  // Todas las deudas del usuario (tanto las que debe como las que le deben)
  @OneToMany(() => Deuda, (deuda) => deuda.usuario)
  deudas: Deuda[];

  @BeforeInsert()
  checkFieldsBeforeInsert() {
    console.log('Before normalize:', this.email);
    this.email = this.email.toLowerCase().trim();
    console.log('After normalize:', this.email);
  }

  @BeforeUpdate()
  checkFieldsBeforeUpdate() {
    this.checkFieldsBeforeInsert();
  }
}
