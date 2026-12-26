import { db } from "./db.js";

await db.query(`
  CREATE TABLE IF NOT EXISTS bookings (
    id text PRIMARY KEY,
    day date NOT NULL,
    time text NOT NULL,
    table_number integer NOT NULL,
    guests integer NOT NULL,
    name text NOT NULL,
    email text,
    created_at timestamptz NOT NULL DEFAULT now(),
    UNIQUE (day, time, table_number)
  );
  CREATE TABLE IF NOT EXISTS reminder_runs (
    host text PRIMARY KEY,
    due_at timestamptz NOT NULL
  );`);
await db.end();
