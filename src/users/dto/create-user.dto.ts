import { RolUsuario } from '../user.entity';

export class CreateUserDto {
  nombre!: string;
  email!: string;
  password!: string;
  rol!: RolUsuario;
}