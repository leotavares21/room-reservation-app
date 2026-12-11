"use client";

import { useEffect, useState } from "react";

import {
  getRooms,
  getReservations,
  createReservation,
  deleteReservation,
} from "../src/services/api";

import { Room, Reservation } from "../src/types";

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);

  const [guestName, setGuestName] = useState("");
  const [roomId, setRoomId] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const [message, setMessage] = useState("");

  async function loadData() {
    try {
      const [roomsData, reservationsData] = await Promise.all([
        getRooms(),
        getReservations(),
      ]);

      setRooms(roomsData);
      setReservations(reservationsData);
    } catch {
      setMessage("Erro ao carregar informações");
    }
  }

  useEffect(() => {
    let cancelled = false;

    Promise.all([getRooms(), getReservations()])
      .then(([roomsData, reservationsData]) => {
        if (cancelled) return;

        setRooms(roomsData);
        setReservations(reservationsData);
      })
      .catch(() => {
        if (!cancelled) setMessage("Erro ao carregar informações");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await createReservation({
        guestName,
        roomId: Number(roomId),
        checkIn,
        checkOut,
      });

      setMessage("Reserva criada com sucesso!");

      setGuestName("");
      setRoomId("");
      setCheckIn("");
      setCheckOut("");

      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Erro ao reservar");
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteReservation(id);

      setMessage("Reserva cancelada com sucesso!");

      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Erro ao cancelar");
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <h1 className="text-3xl font-bold">Hotel Reservation</h1>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Quartos disponíveis</h2>

          <div className="grid grid-cols-2 gap-4">
            {rooms.map((room) => (
              <div key={room.id} className="rounded-lg border p-4">
                <h3 className="font-semibold">{room.name}</h3>
                <p className="text-gray-500">{room.type}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Nova reserva</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              className="w-full rounded-lg border p-3"
              placeholder="Nome do hóspede"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              required
            />

            <select
              className="w-full rounded-lg border p-3"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              required
            >
              <option value="">Selecione um quarto</option>

              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} - {room.type}
                </option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                className="rounded-lg border p-3"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
              />

              <input
                type="date"
                className="rounded-lg border p-3"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 p-3 text-white"
            >
              Realizar reserva
            </button>
          </form>

          {message && <p className="mt-4 text-sm">{message}</p>}
        </section>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Reservas cadastradas</h2>

          <div className="space-y-3">
            {reservations.map((reservation) => (
              <div
                key={reservation.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div>
                  <p className="font-semibold">{reservation.guestName}</p>

                  <p className="text-sm text-gray-500">
                    {reservation.roomName}
                  </p>

                  <p className="text-sm text-gray-500">
                    {reservation.checkIn} até {reservation.checkOut}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(reservation.id)}
                  className="rounded-lg bg-red-500 px-3 py-2 text-white"
                >
                  Cancelar
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
