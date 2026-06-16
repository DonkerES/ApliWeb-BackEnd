import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

export enum EstadoEquipo {
  DISPONIBLE = 'disponible',
  PRESTADO = 'prestado',
  MANTENIMIENTO = 'mantenimiento',
}

@Entity({ name: 'equipos' })
export class Equipo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ type: 'text', nullable: true })
  descripcion!: string;

  @Column({
    type: 'enum',
    enum: EstadoEquipo,
    default: EstadoEquipo.DISPONIBLE,
  })
  estado!: EstadoEquipo;
}