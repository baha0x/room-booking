# Архитектура

## Файлдар құрылымы

```
room-booking/
├── data/data.js
├── utils/roomUtils.js
├── services/bookingService.js
├── validation.js
├── main.js
├── architecture.md
└── package.json
```

## Модульдердің тәуелділік сызбасы

```
main.js ──► utils/roomUtils.js
   │
   ├──────► services/bookingService.js ──► utils/roomUtils.js
   │
   ├──────► validation.js
   │
   └──────► data/data.js
```

Тәуелділік тек бір бағытта жүреді (`main.js` → `bookingService.js` → `roomUtils.js`), сондықтан циклдік импорт жоқ. Деректер функцияларға тек параметр ретінде беріледі.

## Брондау алгоритмі (createBooking)

```
Кіріс: rooms, bookings, candidate
  │
  ├─ roomId rooms ішінде жоқ?          ─► Бас тарту: аудитория табылмады
  ├─ startTime >= endTime?             ─► Бас тарту: уақыт аралығы дұрыс емес
  ├─ candidate.id бұрыннан бар?        ─► Бас тарту: id қайталанады
  ├─ isRoomAvailable() == false?       ─► Бас тарту: уақыт аралықтары қабаттасады
  ▼
Нәтиже: { success: true, bookings: [...bookings, candidate], error: null }
```

## Қабылданған шешімдер

- `roomUtils.js` — тек аудитория тізімімен жұмыс істейтін таза функциялар (іздеу, сүзгілеу), брондауға тәуелсіз.
- `bookingService.js` — барлық брондау логикасы осында: қолжетімділікті тексеру және жазба қосу.
- `validation.js` — студент аты, күн, уақыт және id тексерулері; жеке модуль болғандықтан басқа модульдерге тәуелсіз.
- `cancelBooking` және `findAvailableRooms` — брондау логикасы болғандықтан `bookingService.js` ішінде; соңғысы `filterByCapacity` және `isRoomAvailable` функцияларын қайта пайдаланады.
- `createBooking` қолжетімділікті `isRoomAvailable` арқылы тексереді, алгоритм қайталанбайды.
- Қабаттасу шарты: `start < b.end && end > b.start`, сондықтан бір брондаудың соңы келесісінің басымен сәйкес келе алады.
- Сәтсіз брондауда бастапқы массив өзгеріссіз қайтарылады, сәтті болғанда жаңа массив жасалады (`[...bookings, candidate]`).
- `console.log` тек `main.js` ішінде қолданылады.
