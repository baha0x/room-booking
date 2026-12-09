const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDate(date) {
  if (typeof date !== "string" || !DATE_RE.test(date)) return false;
  const d = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date;
}

export function isValidTime(time) {
  return typeof time === "string" && TIME_RE.test(time);
}

export function isValidStudentName(name) {
  return typeof name === "string" && name.trim().length > 0;
}

export function isValidId(id, bookings = []) {
  return Number.isInteger(id) && id > 0 && !bookings.some(b => b.id === id);
}

export function validateBooking(candidate, bookings = []) {
  const errors = [];
  if (!isValidId(candidate.id, bookings)) errors.push("id дұрыс емес немесе қайталанады");
  if (!isValidStudentName(candidate.studentName)) errors.push("студенттің аты бос");
  if (!isValidDate(candidate.date)) errors.push("күн форматы дұрыс емес");
  if (!isValidTime(candidate.startTime) || !isValidTime(candidate.endTime)) {
    errors.push("уақыт форматы дұрыс емес");
  } else if (candidate.startTime >= candidate.endTime) {
    errors.push("уақыт аралығы дұрыс емес");
  }
  return { valid: errors.length === 0, errors };
}
