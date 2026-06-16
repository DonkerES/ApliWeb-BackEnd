import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Equipo } from '../equipos/equipo.entity';

export enum EstadoPrestamo {
  PENDIENTE = 'pendiente',
  APROBADO = 'aprobado',
  DEVUELTO = 'devuelto',
}

@Entity({ name: 'prestamos' })
export class Prestamo {
  @PrimaryGeneratedColumn()
  id!: number;

  // Relación: Muchos préstamos pueden pertenecer a un usuario
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  // Relación: Muchos préstamos pueden asociarse a un equipo
  @ManyToOne(() => Equipo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'equipo_id' })
  equipo!: Equipo;

  @Column({ name: 'fecha_prestamo', type: 'datetime' })
  fecha_prestamo!: Date;

  @Column({ name: 'fecha_devolucion', type: 'datetime', nullable: true })
  fecha_devolucion?: Date | null;

  @Column({
    type: 'enum',
    enum: EstadoPrestamo,
    default: EstadoPrestamo.PENDIENTE,
  })
  estado!: EstadoPrestamo;
}