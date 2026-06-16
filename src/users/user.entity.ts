import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

export enum RolUsuario {
  ADMIN = 'admin',
  ESTUDIANTE = 'estudiante',
  DOCENTE = 'docente',
}

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ length: 150, unique: true })
  email!: string;

  @Column({ length: 255 })
  password!: string;

  @Column({
    type: 'enum',
    enum: RolUsuario,
  })
  rol!: RolUsuario;
}