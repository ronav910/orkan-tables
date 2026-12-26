import { useEffect, useState } from "react";
import { show, request } from "./api.js";
import { Booking } from "./Booking.jsx";
import { Dish, SetTable } from "./Dishes.jsx";
import { menu } from "./menu.js";

export function App() {
  const [path, setPath] = useState(location.pathname);
  useEffect(() => {
    const update = () => setPath(location.pathname);
    addEventListener("popstate", update);
    return () => removeEventListener("popstate", update);
  }, []);

  const [, page, id] = path.split("/");
  return page === "booking" && id ? <Confirmation id={id} /> : <Front />;
}

function Front() {
  return (
    <>
      <header className="hero">
        <nav>
          <a href="#menu">Menu</a>
          <a href="#book">Book a table</a>
          <a href="#visit">Find us</a>
        </nav>
        <div className="title">
          <h1>Samphire</h1>
          <p>A small restaurant by the water. Nine tables, one short menu, and fish that was swimming this morning.</p>
          <a className="button" href="#book">
            Book a table
          </a>
        </div>
        <SetTable />
      </header>

      <main>
        <section id="menu">
          <h2>Tonight's menu</h2>
          <div className="courses">
            {menu.map((course) => (
              <article key={course.title}>
                <Dish of={course.picture} />
                <h3>{course.title}</h3>
                <ul>
                  {course.dishes.map(([name, about, price]) => (
                    <li key={name}>
                      <strong>{name}</strong>
                      <span className="price">{price}</span>
                      <span>{about}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="note">Prices in euros. Tell us about allergies, and the kitchen will find something for you.</p>
        </section>
        <Booking />
      </main>
      <Footer />
    </>
  );
}

function Confirmation({ id }) {
  const [booking, setBooking] = useState();
  const [error, setError] = useState("");
  useEffect(() => {
    request("/bookings/" + id).then(setBooking, (e) => setError(e.message));
  }, [id]);

  return (
    <>
      <main className="confirmed">
        {error && (
          <>
            <h1>We can't find your booking.</h1>
            <p>{error}</p>
          </>
        )}
        {booking && (
          <>
            <h1>Your table is set, {booking.name.split(" ")[0]}.</h1>
            <p className="big">
              {show(booking.day, { weekday: "long", day: "numeric", month: "long" })} at {booking.time}, table {booking.table}, for{" "}
              {booking.guests === 1 ? "one" : booking.guests}.
            </p>
            <p>We keep it for you for 15 minutes. If you're running late, just call.</p>
          </>
        )}
        <a className="button" href="/">
          Back to Samphire
        </a>
      </main>
      <Footer />
    </>
  );
}

const Footer = () => (
  <footer id="visit">
    <div>
      <h2>Find us</h2>
      <p>
        3 Tidemill Lane
        <br />
        the yellow door behind the boat shed
      </p>
    </div>
    <div>
      <h2>Open</h2>
      <p>
        Tuesday to Saturday
        <br />
        17:30 until the last guest leaves
      </p>
    </div>
    <p className="note">This is a demo website. The restaurant is made up, so please don't turn up hungry.</p>
  </footer>
);
