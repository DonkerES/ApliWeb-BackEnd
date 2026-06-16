import { EstadoEquipo } from '../equipo.entity';

export class CreateEquipoDto {
  nombre!: string;
  descripcion?: string;
  estado?: EstadoEquipo;
}