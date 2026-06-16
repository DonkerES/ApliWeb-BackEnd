import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PrestamosService } from './prestamos.service';
import { PrestamosController } from './prestamos.controller';
import { Prestamo } from './prestamo.entity';
import { Equipo } from 'src/equipos/equipo.entity';
import { Solicitud } from 'src/solicitudes/solicitud.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Prestamo, Equipo, Solicitud]), // 👈 Registra los 3 aquí
  ],
  controllers: [PrestamosController],
  providers: [PrestamosService],
})
export class PrestamosModule {}