import { RolUsuario } from '../../users/user.entity';

export class RegisterDto {
  nombre!: string;
  email!: string;
  password!: string;
  rol!: RolUsuario;
}