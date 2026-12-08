import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
// import { RoomController } from './rooms/rooms.controller.js';
// import { RoomService } from './rooms/rooms.service.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY!,
      appSecret: process.env.OBSERVE_APP_SECRET!,
      serviceId: 'meu-projeto',
    }),
  ],
//   controllers: [RoomController],
//   providers: [RoomService],
})
export class AppModule {}
