import { Module } from '@nestjs/common';
import { RoomsModule } from './rooms/rooms.module.js';
import { ReservationsModule } from './reservations/reservations.module.js';

@Module({
  imports: [RoomsModule, ReservationsModule],
})
export class AppModule {}
