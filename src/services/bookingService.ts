import type { Room } from "@/types/room";
import type { Booking } from "@/types/booking";

const apiUrl = import.meta.env.VITE_API_URL;

export const fetchRooms = async (): Promise<Room[]> => {
  const res = await fetch(`${apiUrl}/rooms`);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  const rooms: Room[] = await res.json();
  return rooms;
};

export const createBooking = async (
  booking: Omit<Booking, "id" | "createdAt">,
): Promise<Booking> => {
  const res = await fetch(`${apiUrl}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  const createdBooking: Booking = await res.json();
  return createdBooking;
};
