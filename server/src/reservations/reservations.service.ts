import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { RoomsService } from '../rooms/rooms.service.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';

@Injectable()
export class ReservationsService {
  private reservations: {
    id: number;
    guestName: CreateReservationDto['guestName'];
    roomId: CreateReservationDto['roomId'];
    roomName: string;
    checkIn: CreateReservationDto['checkIn'];
    checkOut: CreateReservationDto['checkOut'];
    createdAt: string;
  }[] = [];

  private nextId = 1;

  constructor(private readonly roomsService: RoomsService) {}

  findAll() {
    return this.reservations;
  }

  create(dto: CreateReservationDto) {
    const room = this.roomsService
      .findAll()
      .find((room) => room.id === dto.roomId);

    if (!room) {
      throw new NotFoundException('Quarto não encontrado');
    }

    if (dto.checkOut <= dto.checkIn) {
      throw new BadRequestException('A saída deve ser posterior à entrada');
    }

    const today = new Date();
    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-');

    if (dto.checkIn < todayString) {
      throw new BadRequestException(
        'A data de entrada não pode ser no passado',
      );
    }

    const conflict = this.reservations.some((reservation) => {
      return (
        reservation.roomId === dto.roomId &&
        dto.checkIn < reservation.checkOut &&
        dto.checkOut > reservation.checkIn
      );
    });

    if (conflict) {
      throw new ConflictException('Quarto já reservado nesse período');
    }

    const reservation = {
      id: this.nextId++,
      guestName: dto.guestName,
      roomId: room.id,
      roomName: room.name,
      checkIn: dto.checkIn,
      checkOut: dto.checkOut,
      createdAt: new Date().toISOString(),
    };

    this.reservations.push(reservation);

    return reservation;
  }

  remove(id: number) {
    // 1. Encontrar a reserva
    const index = this.reservations.findIndex(
      (reservation) => reservation.id === id,
    );

    // 2. Verificar se existe
    if (index === -1) {
      throw new NotFoundException('Reserva não encontrada');
    }

    // 3. Remover a reserva
    this.reservations.splice(index, 1);

    // 4. Retornar confirmação
    return {
      message: 'Reserva cancelada com sucesso',
    };
  }
}
