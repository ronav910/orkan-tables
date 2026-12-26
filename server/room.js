// The dining room. x and y are where a table stands on the plan, in percent.
export const tables = [
  { number: 1, seats: 2, x: 12, y: 18, place: "by the window" },
  { number: 2, seats: 2, x: 12, y: 50, place: "by the window" },
  { number: 3, seats: 2, x: 12, y: 82, place: "by the window" },
  { number: 4, seats: 4, x: 37, y: 26, place: "in the middle of the room" },
  { number: 5, seats: 4, x: 37, y: 72, place: "in the middle of the room" },
  { number: 6, seats: 6, x: 62, y: 72, place: "at the long table" },
  { number: 7, seats: 2, x: 62, y: 22, place: "at the kitchen counter" },
  { number: 8, seats: 2, x: 84, y: 22, place: "at the kitchen counter" },
  { number: 9, seats: 8, x: 86, y: 70, place: "in the garden room" },
];

export const times = ["17:30", "19:00", "20:30"];

/** Tuesday to Saturday. */
export const isOpen = (day) => ![0, 1].includes(new Date(day + "T00:00:00Z").getUTCDay());
