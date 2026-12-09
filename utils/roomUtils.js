export function searchRooms(rooms, query) {
  const q = String(query).trim().toLowerCase();
  return rooms.filter(r => r.name.toLowerCase().includes(q) || String(r.id) === q);
}

export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter(r => r.capacity >= minCapacity);
}
