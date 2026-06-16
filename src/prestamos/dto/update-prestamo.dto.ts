import { EstadoPrestamo } from '../prestamo.entity';

export class UpdatePrestamoDto {
  userId?: number;
  equipoId?: number;
  fecha_prestamo?: Date;
  fecha_devolucion?: Date;
  estado?: EstadoPrestamo;
}