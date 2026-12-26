import { hostname } from "node:os";
import { db } from "./db.js";

const wait = 15; // seconds after the start, so that the website is up first

/** Prepares reminders once after every start, for the bookings made before it. */
export async function scheduleReminders() {
  // If we stopped before the reminders were done, they are due right away.
  await db.query(
    "INSERT INTO reminder_runs (host, due_at) VALUES ($1, now() + $2 * interval '1 second') ON CONFLICT DO NOTHING",
    [hostname(), wait],
  );
  const { rows } = await db.query("SELECT extract(epoch FROM due_at - now()) * 1000 AS ms FROM reminder_runs WHERE host = $1", [hostname()]);
  setTimeout(prepareReminders, Math.max(0, rows[0].ms));
}

async function prepareReminders() {
  const { rows } = await db.query(
    `SELECT name, email FROM bookings, reminder_runs
     WHERE host = $1 AND created_at < due_at - $2 * interval '1 second' AND day >= current_date ORDER BY day, time`,
    [hostname(), wait],
  );
  const reminders = rows.map(({ name, email }) => ({ to: email.toLowerCase(), subject: `See you soon, ${name}` }));
  console.log(`${reminders.length} reminders are ready`);
}
