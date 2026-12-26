import { useEffect, useRef, useState } from "react";
import { newId, openDays, request, show } from "./api.js";

const days = openDays(10);

export function Booking() {
  const [room, setRoom] = useState({ tables: [], times: [] });
  const [taken, setTaken] = useState({});
  const [day, setDay] = useState(days[0]);
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [number, setNumber] = useState(null);
  const [state, setState] = useState({ busy: false, error: "" });
  const id = useRef(newId()); // stays the same when the guest tries again

  useEffect(() => {
    request("/room").then(setRoom, (error) => setState({ busy: false, error: error.message }));
  }, []);
  const refresh = () => request("/days/" + day).then(setTaken, () => {});
  useEffect(() => {
    refresh();
  }, [day]);

  const free = (table) => table.seats >= guests && !taken[time]?.includes(table.number);
  const table = room.tables.find((t) => t.number === number && free(t));

  function choose(change) {
    id.current = newId(); // something else, so another booking
    setState({ busy: false, error: "" });
    change();
  }

  async function book(submit) {
    submit.preventDefault();
    const { name, email } = Object.fromEntries(new FormData(submit.target));
    setState({ busy: true, error: "" });
    try {
      const booking = await request("/bookings", { id: id.current, day, time, table: table.number, guests, name, email });
      history.pushState(null, "", "/booking/" + booking.id);
      dispatchEvent(new PopStateEvent("popstate"));
      scrollTo(0, 0);
    } catch (error) {
      setState({ busy: false, error: error.message });
      refresh();
    }
  }

  return (
    <section id="book">
      <h2>Book a table</h2>
      <div className="when">
        <fieldset className="days">
          <legend>Day</legend>
          {days.map((d) => (
            <label key={d}>
              <input type="radio" name="day" checked={day === d} onChange={() => choose(() => setDay(d))} />
              <span>
                {show(d, { weekday: "short" })} <b>{show(d, { day: "numeric" })}</b> {show(d, { month: "short" })}
              </span>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Time</legend>
          {room.times.map((t) => (
            <label key={t}>
              <input type="radio" name="time" checked={time === t} onChange={() => choose(() => setTime(t))} />
              <span>{t}</span>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Guests</legend>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <label key={n}>
              <input type="radio" name="guests" checked={guests === n} onChange={() => choose(() => setGuests(n))} />
              <span>{n}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="where">
        <div className="plan" role="group" aria-label="Choose a table">
          <span className="wall water">Water</span>
          <span className="wall kitchen">Kitchen</span>
          <span className="wall garden">Garden room</span>
          {room.tables.map((t) => (
            <button
              key={t.number}
              type="button"
              className={`table for-${t.seats}`}
              style={{ left: t.x + "%", top: t.y + "%" }}
              aria-pressed={table === t}
              aria-label={`Table ${t.number} for ${t.seats}, ${t.place}${free(t) ? "" : ", not free"}`}
              disabled={!free(t) || state.busy}
              onClick={() => choose(() => setNumber(t.number))}
            >
              {t.number}
            </button>
          ))}
        </div>

        <form onSubmit={book}>
          <p className="choice" aria-live="polite">
            {table ? (
              <>
                Table {table.number}, {table.place}, on {show(day, { weekday: "long", day: "numeric", month: "long" })} at {time}.
              </>
            ) : (
              "Choose a table on the plan."
            )}
          </p>
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Email, if you'd like a reminder
            <input name="email" type="email" autoComplete="email" maxLength={200} />
          </label>
          {state.error && <p role="alert">{state.error}</p>}
          <button className="button" disabled={!table || state.busy}>
            {state.busy ? "Booking…" : "Book this table"}
          </button>
        </form>
      </div>
    </section>
  );
}
