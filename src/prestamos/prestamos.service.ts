import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prestamo, EstadoPrestamo } from './prestamo.entity';
import { Equipo, EstadoEquipo } from '../equipos/equipo.entity';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { User } from '../users/user.entity';

@Injectable()
export class PrestamosService {
  constructor(
    @InjectRepository(Prestamo)
    private readonly prestamoRepository: Repository<Prestamo>,
    @InjectRepository(Equipo)
    private readonly equipoRepository: Repository<Equipo>,
  ) {}

  async create(createPrestamoDto: CreatePrestamoDto): Promise<Prestamo> {
    const nuevoPrestamo = this.prestamoRepository.create({
      fecha_prestamo: createPrestamoDto.fecha_prestamo,
      fecha_devolucion: createPrestamoDto.fecha_devolucion,
      estado: createPrestamoDto.estado || EstadoPrestamo.PENDIENTE,
      user: { id: createPrestamoDto.userId } as User,
      equipo: { id: createPrestamoDto.equipoId } as Equipo,
    });

    const saved = await this.prestamoRepository.save(nuevoPrestamo);

    // Actualizar equipo a 'prestado'
    await this.equipoRepository.update(createPrestamoDto.equipoId, { estado: EstadoEquipo.PRESTADO });

    return await this.findOne(saved.id);
  }

  async findAll(): Promise<Prestamo[]> {
    return await this.prestamoRepository.find({
      relations: { user: true, equipo: true },
    });
  }

  async findOne(id: number): Promise<Prestamo> {
    const prestamo = await this.prestamoRepository.findOne({
      where: { id },
      relations: { user: true, equipo: true },
    });

    if (!prestamo) {
      throw new NotFoundException(`Préstamo con ID ${id} no encontrado`);
    }

    return prestamo;
  }

  async update(id: number, updatePrestamoDto: UpdatePrestamoDto): Promise<Prestamo> {
    const prestamo = await this.findOne(id);
    const previousEstado = prestamo.estado;

    if (updatePrestamoDto.fecha_prestamo) {
      prestamo.fecha_prestamo = updatePrestamoDto.fecha_prestamo;
    }
    if (updatePrestamoDto.fecha_devolucion) {
      prestamo.fecha_devolucion = updatePrestamoDto.fecha_devolucion;
    }
    if (updatePrestamoDto.estado) {
      prestamo.estado = updatePrestamoDto.estado as EstadoPrestamo;
    }
    if (updatePrestamoDto.userId) {
      prestamo.user = { id: updatePrestamoDto.userId } as User;
    }
    if (updatePrestamoDto.equipoId) {
      prestamo.equipo = { id: updatePrestamoDto.equipoId } as Equipo;
    }

    if (
      previousEstado !== EstadoPrestamo.DEVUELTO &&
      prestamo.estado === EstadoPrestamo.DEVUELTO
    ) {
      prestamo.fecha_devolucion = updatePrestamoDto.fecha_devolucion ?? new Date();
    }

    return await this.prestamoRepository.save(prestamo);
  }

  async remove(id: number): Promise<{ message: string }> {
    const prestamo = await this.findOne(id);
    await this.prestamoRepository.remove(prestamo);
    return { message: `Préstamo con ID ${id} eliminado correctamente` };
  }
}