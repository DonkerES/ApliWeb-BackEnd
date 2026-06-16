import { EstadoSolicitud } from '../solicitud.entity';

export class UpdateSolicitudDto {
  userId?: number;
  equipoId?: number;
  motivo?: string;
  estado?: EstadoSolicitud;
}