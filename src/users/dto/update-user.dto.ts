import { RolUsuario } from '../user.entity';

export class UpdateUserDto {
  nombre?: string;
  email?: string;
  password?: string;
  rol?: RolUsuario;
}