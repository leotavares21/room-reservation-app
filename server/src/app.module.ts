import { Module } from '@nestjs/common';
import { RoomsModule } from './rooms/rooms.module.js';

@Module({
  imports: [RoomsModule],
})
export class AppModule {}