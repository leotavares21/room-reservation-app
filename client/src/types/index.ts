export interface Room {
  id: number;
  name: string;
  type: string;
}

export interface Reservation {
  id: number;
  guestName: string;
  roomId: number;
  roomName: string;
  checkIn: string;
  checkOut: string;
  createdAt: string;
}

export interface CreateReservation {
  guestName: string;
  roomId: number;
  checkIn: string;
  checkOut: string;
}