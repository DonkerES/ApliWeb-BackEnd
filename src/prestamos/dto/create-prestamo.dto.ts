import { EstadoPrestamo } from '../prestamo.entity';

export class CreatePrestamoDto {
  userId!: number;
  equipoId!: number;
  fecha_prestamo!: Date;
  fecha_devolucion?: Date | null;
  estado?: EstadoPrestamo;
}