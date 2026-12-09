import { Injectable } from '@nestjs/common';

@Injectable()
export class RoomsService {
  private rooms = [
    {
      id: 1,
      name: 'Sala 101',
      type: 'Standard',
    },
    {
      id: 2,
      name: 'Sala 102',
      type: 'Premium',
    },
  ];

  findAll() {
    return this.rooms;
  }
}
