import { EstadoEquipo } from '../equipo.entity';

export class UpdateEquipoDto {
  nombre?: string;
  descripcion?: string;
  estado?: EstadoEquipo;
}