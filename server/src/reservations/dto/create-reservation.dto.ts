import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsDateString,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateReservationDto {

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  guestName: string;

  @Type(() => Number)
  @IsInt()
  roomId: number;

  @IsDateString()
  checkIn: string;

  @IsDateString()
  checkOut: string;
}