import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Solicitud, EstadoSolicitud } from './solicitud.entity';
import { CreateSolicitudDto } from './dto/create-solicitud.dto';
import { UpdateSolicitudDto } from './dto/update-solicitud.dto';
import { User } from '../users/user.entity';
import { Equipo, EstadoEquipo } from '../equipos/equipo.entity';
import { Prestamo, EstadoPrestamo } from '../prestamos/prestamo.entity';

@Injectable()
export class SolicitudesService {
  constructor(
    @InjectRepository(Solicitud)
    private readonly solicitudRepository: Repository<Solicitud>,
    @InjectRepository(Prestamo)
    private readonly prestamoRepository: Repository<Prestamo>,
    @InjectRepository(Equipo)
    private readonly equipoRepository: Repository<Equipo>,
  ) {}

  async create(createSolicitudDto: CreateSolicitudDto): Promise<Solicitud> {
    const nuevaSolicitud = this.solicitudRepository.create({
      motivo: createSolicitudDto.motivo,
      estado: createSolicitudDto.estado,
      user: { id: createSolicitudDto.userId } as User,
      equipo: { id: createSolicitudDto.equipoId } as Equipo,
    });
    return await this.solicitudRepository.save(nuevaSolicitud);
  }

  async findAll(): Promise<Solicitud[]> {
    return await this.solicitudRepository.find({ relations: { user: true, equipo: true } });
  }

  async findOne(id: number): Promise<Solicitud> {
    const solicitud = await this.solicitudRepository.findOne({
      where: { id },
      relations: { user: true, equipo: true },
    });
    if (!solicitud) {
      throw new NotFoundException(`Solicitud con ID ${id} no encontrada.`);
    }
    return solicitud;
  }

  async update(id: number, updateSolicitudDto: UpdateSolicitudDto): Promise<Solicitud> {
    const solicitud = await this.findOne(id);
    const previousEstado = solicitud.estado;

    if (updateSolicitudDto.userId) {
      solicitud.user = { id: updateSolicitudDto.userId } as User;
    }
    if (updateSolicitudDto.equipoId) {
      solicitud.equipo = { id: updateSolicitudDto.equipoId } as Equipo;
    }

    this.solicitudRepository.merge(solicitud, {
      motivo: updateSolicitudDto.motivo,
      estado: updateSolicitudDto.estado,
    });

    const savedSolicitud = await this.solicitudRepository.save(solicitud);

    if (
      previousEstado !== EstadoSolicitud.APROBADO &&
      savedSolicitud.estado === EstadoSolicitud.APROBADO
    ) {
      const nuevoPrestamo = this.prestamoRepository.create({
        fecha_prestamo: new Date(),
        fecha_devolucion: null,
        estado: EstadoPrestamo.APROBADO,
        user: { id: savedSolicitud.user.id } as User,
        equipo: { id: savedSolicitud.equipo.id } as Equipo,
      });

      await this.prestamoRepository.save(nuevoPrestamo);
      await this.equipoRepository.update(savedSolicitud.equipo.id, {
        estado: EstadoEquipo.PRESTADO,
      });
    }

    return savedSolicitud;
  }

  async remove(id: number): Promise<{ message: string }> {
    const solicitud = await this.findOne(id);
    await this.solicitudRepository.remove(solicitud);
    return { message: `Solicitud con ID ${id} eliminada correctamente.` };
  }
}