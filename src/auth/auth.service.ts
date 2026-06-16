import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const newUser = await this.usersService.create(registerDto);
    return { message: 'Usuario registrado exitosamente', userId: newUser.id };
  }

  async login(loginDto: LoginDto) {
    console.log('[auth] login attempt for:', loginDto.email);
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user) {
      console.log('[auth] user not found for email:', loginDto.email);
      throw new UnauthorizedException('Credenciales inválidas');
    }

    console.log('[auth] user found:', { id: user.id, email: user.email, rol: user.rol });
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    console.log('[auth] password compare result for', loginDto.email, isPasswordValid);

    if (!isPasswordValid) {
      console.log('[auth] invalid password for:', loginDto.email);
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { sub: user.id, email: user.email, rol: user.rol };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol
      }
    };
  }
}