import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { createBooking, cancelBooking, findAvailableRooms } from "./services/bookingService.js";
import { validateBooking } from "./validation.js";

const date = "2026-12-10";
const names = list => list.map(r => r.name).join(", ");
let passed = 0;
let total = 0;

function check(title, expected, actual) {
  total++;
  const ok = expected === actual;
  if (ok) passed++;
  console.log(`${ok ? "OK  " : "FAIL"} ${title}\n     күтілетін: ${expected}\n     нақты:     ${actual}`);
}

function bookingCase(title, id, roomId, startTime, endTime, expectedError) {
  const candidate = { id, roomId, studentName: "Test", date, startTime, endTime };
  const result = createBooking(rooms, bookings, candidate);
  const actual = result.success ? "Сәтті" : `Бас тарту: ${result.error}`;
  const expected = expectedError ? `Бас тарту: ${expectedError}` : "Сәтті";
  check(title, expected, actual);
  return result;
}

console.log("=== Негізгі сценарийлер ===");
check("Іздеу «301»", "301", names(searchRooms(rooms, "301")));
check("Сыйымдылық >= 30", "301, 502", names(filterByCapacity(rooms, 30)));

bookingCase("№301, 09:30–10:30", 2, 1, "09:30", "10:30", "Уақыт аралықтары қабаттасады");
const ok = bookingCase("№301, 11:30–12:00", 3, 1, "11:30", "12:00", null);
bookingCase("№405, 10:00–11:30", 4, 2, "10:00", "11:30", null);
bookingCase("№301, 11:00–10:00", 5, 1, "11:00", "10:00", "Уақыт аралығы дұрыс емес");
bookingCase("Аудитория 999", 6, 999, "10:00", "11:00", "Аудитория табылмады");

check("Бастапқы массив өзгермеді", "1", String(bookings.length));
check("Жаңа массивте жазба қосылды", "2", String(ok.bookings.length));

console.log("\n=== Қосымша тапсырмалар ===");
const cancelled = cancelBooking(ok.bookings, 3);
check("cancelBooking: id=3 жойылды", "1", String(cancelled.bookings.length));
check("cancelBooking: жоқ id", "Брондау табылмады", cancelBooking(bookings, 99).error);

const valid = validateBooking({ id: 2, studentName: "Aru", date, startTime: "12:00", endTime: "13:00" }, bookings);
check("validateBooking: дұрыс деректер", "true", String(valid.valid));
const invalid = validateBooking({ id: 1, studentName: " ", date: "2026-13-40", startTime: "25:00", endTime: "10:00" }, bookings);
check("validateBooking: қате деректер", "false", String(invalid.valid));
console.log(`     қателер: ${invalid.errors.join("; ")}`);

const free = findAvailableRooms(rooms, bookings, { minCapacity: 25, date, startTime: "10:30", endTime: "11:00" });
check("findAvailableRooms: 25+, 10:30–11:00", "405, 502", names(free));
const free2 = findAvailableRooms(rooms, bookings, { minCapacity: 30, date, startTime: "11:30", endTime: "12:30" });
check("findAvailableRooms: 30+, 11:30–12:30", "301, 502", names(free2));

console.log(`\nНәтиже: ${passed}/${total}`);
