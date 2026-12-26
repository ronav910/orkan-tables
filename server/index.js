import { fileURLToPath } from "node:url";
import express from "express";
import { db } from "./db.js";
import { book, find, Refused, taken } from "./bookings.js";
import { scheduleReminders } from "./reminders.js";
import { tables, times } from "./room.js";

const app = express();
const site = fileURLToPath(new URL("../dist", import.meta.url));
app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

app.get("/healthz", async (req, res) => {
  await db.query("SELECT 1");
  res.json({ status: "ok" });
});
app.get("/api/room", (req, res) => res.json({ tables, times }));
app.get("/api/days/:day", async (req, res) => res.json(await taken(req.params.day)));
app.post("/api/bookings", async (req, res) => res.status(201).json(await book(req.body)));
app.get("/api/bookings/:id", async (req, res) => {
  const booking = await find(req.params.id);
  if (!booking) throw new Refused(404, "We can't find that booking.");
  res.json(booking);
});
app.use("/api", () => {
  throw new Refused(404, "There is nothing here.");
});

app.use(express.static(site, { index: false, maxAge: "1h" }));
app.get("/{*page}", (req, res) => res.sendFile("index.html", { root: site }));

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error instanceof Refused) return res.status(error.status).json({ error: error.message });
  if (error.status >= 400 && error.status < 500) return res.status(error.status).json({ error: "We couldn't read that." });
  console.error(error);
  res.status(500).json({ error: "Something went wrong on our side. Please try again." });
});

const server = app.listen(process.env.PORT || 3000);
scheduleReminders().catch((error) => console.error("could not plan the reminders:", error.message));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
