import { filterByCapacity } from "../utils/roomUtils.js";

export function isRoomAvailable(bookings, candidate) {
  return !bookings.some(b =>
    b.roomId === candidate.roomId &&
    b.date === candidate.date &&
    candidate.startTime < b.endTime &&
    candidate.endTime > b.startTime
  );
}

export function createBooking(rooms, bookings, candidate) {
  const fail = error => ({ success: false, bookings, error });

  if (!rooms.some(r => r.id === candidate.roomId)) return fail("Аудитория табылмады");
  if (candidate.startTime >= candidate.endTime) return fail("Уақыт аралығы дұрыс емес");
  if (bookings.some(b => b.id === candidate.id)) return fail("Брондау id қайталанады");
  if (!isRoomAvailable(bookings, candidate)) return fail("Уақыт аралықтары қабаттасады");

  return { success: true, bookings: [...bookings, candidate], error: null };
}

export function cancelBooking(bookings, id) {
  if (!bookings.some(b => b.id === id)) {
    return { success: false, bookings, error: "Брондау табылмады" };
  }
  return { success: true, bookings: bookings.filter(b => b.id !== id), error: null };
}

export function findAvailableRooms(rooms, bookings, { minCapacity, date, startTime, endTime }) {
  return filterByCapacity(rooms, minCapacity).filter(room =>
    isRoomAvailable(bookings, { roomId: room.id, date, startTime, endTime })
  );
}
