import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SolicitudesService } from './solicitudes.service';
import { SolicitudesController } from './solicitudes.controller';
import { Solicitud } from './solicitud.entity';
import { Prestamo } from '../prestamos/prestamo.entity';
import { Equipo } from '../equipos/equipo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Solicitud, Prestamo, Equipo])],
  controllers: [SolicitudesController],
  providers: [SolicitudesService],
})
export class SolicitudesModule {}