import { Module } from '@nestjs/common';

import { ReservationsController } from './reservations.controller.js';
import { ReservationsService } from './reservations.service.js';
import { RoomsModule } from '../rooms/rooms.module.js';

@Module({
  imports: [RoomsModule],
  controllers: [ReservationsController],
  providers: [ReservationsService],
})
export class ReservationsModule {}
