import { EstadoSolicitud } from '../solicitud.entity';

export class CreateSolicitudDto {
  userId!: number;
  equipoId!: number;
  motivo!: string;
  estado?: EstadoSolicitud;
}