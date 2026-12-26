import { db } from "./db.js";
import { isOpen, tables, times } from "./room.js";

export class Refused extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const isDay = (day) =>
  typeof day === "string" && /^\d{4}-\d\d-\d\d$/.test(day) && !Number.isNaN(Date.parse(day)) && new Date(day).toISOString().startsWith(day);

export function check({ id, day, time, table: number, guests, name, email } = {}, today = new Date()) {
  const table = tables.find((t) => t.number === number);
  if (typeof id !== "string" || !/^[\w-]{1,64}$/.test(id)) throw new Refused(400, "The booking has no valid number.");
  if (!isDay(day) || day < today.toISOString().slice(0, 10)) throw new Refused(400, "Choose a day that is still to come.");
  if (!isOpen(day)) throw new Refused(400, "We are closed on Sundays and Mondays.");
  if (!times.includes(time)) throw new Refused(400, "Choose one of our times.");
  if (!table) throw new Refused(400, "Choose a table.");
  if (!Number.isInteger(guests) || guests < 1 || guests > table.seats) {
    throw new Refused(400, `Table ${number} has room for ${table.seats}.`);
  }
  if (typeof name !== "string" || !name.trim() || name.length > 100) throw new Refused(400, "Tell us your name.");
  if (email && (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) || email.length > 200)) {
    throw new Refused(400, "That email address doesn't look right.");
  }
  return { id, day, time, table: number, guests, name: name.trim(), email: email || null };
}

export async function book(input) {
  const b = check(input);
  await db.query(
    `INSERT INTO bookings (id, day, time, table_number, guests, name, email) VALUES ($1, $2, $3, $4, $5, $6, $7)
     ON CONFLICT DO NOTHING`,
    [b.id, b.day, b.time, b.table, b.guests, b.name, b.email],
  );
  const saved = await find(b.id);
  if (!saved) throw new Refused(409, `Table ${b.table} was just taken. Please choose another one.`);
  return saved;
}

export async function find(id) {
  const { rows } = await db.query(
    `SELECT id, to_char(day, 'YYYY-MM-DD') AS day, time, table_number AS "table", guests, name, created_at AS "createdAt"
     FROM bookings WHERE id = $1`,
    [id],
  );
  return rows[0];
}

/** The tables that are taken on a day, for each time. */
export async function taken(day) {
  if (!isDay(day)) throw new Refused(400, "That is not a day.");
  const { rows } = await db.query("SELECT time, table_number FROM bookings WHERE day = $1", [day]);
  return Object.fromEntries(times.map((time) => [time, rows.filter((r) => r.time === time).map((r) => r.table_number)]));
}
