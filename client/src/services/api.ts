import { Room, Reservation, CreateReservation } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getRooms(): Promise<Room[]> {
  const response = await fetch(`${API_URL}/rooms`);

  if (!response.ok) {
    throw new Error("Erro ao buscar quartos");
  }

  return response.json();
}

export async function getReservations(): Promise<Reservation[]> {
  const response = await fetch(`${API_URL}/reservations`);

  if (!response.ok) {
    throw new Error("Erro ao buscar reservas");
  }

  return response.json();
}

export async function createReservation(
  data: CreateReservation,
): Promise<Reservation> {
  const response = await fetch(`${API_URL}/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Erro ao criar reserva");
  }

  return result;
}

export async function deleteReservation(id: number) {
  const response = await fetch(`${API_URL}/reservations/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Erro ao cancelar reserva");
  }

  return result;
}
