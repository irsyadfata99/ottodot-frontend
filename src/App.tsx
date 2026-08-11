import { useState } from "react";
import BookingPage from "./pages/BookingPage";
import RosterPage from "./pages/RosterPage";
import ThemeToggle from "./components/Themetoggle";
import "./App.css";

type Tab = "booking" | "roster";

export default function App() {
  const [tab, setTab] = useState<Tab>("booking");

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-row">
          <h1 className="app__title">Ottodot Trial Booking</h1>
          <ThemeToggle />
        </div>
        <nav className="tabs">
          <button
            type="button"
            className={
              "tabs__btn" + (tab === "booking" ? " tabs__btn--active" : "")
            }
            onClick={() => setTab("booking")}
          >
            Book a Trial
          </button>
          <button
            type="button"
            className={
              "tabs__btn" + (tab === "roster" ? " tabs__btn--active" : "")
            }
            onClick={() => setTab("roster")}
          >
            Admin: Roster
          </button>
        </nav>
      </header>

      <main className="app__main">
        {tab === "booking" ? <BookingPage /> : <RosterPage />}
      </main>
    </div>
  );
}
