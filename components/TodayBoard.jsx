"use client";
import { useEffect, useState } from "react";
import { TODAY } from "@/lib/data";

const DAYS = ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"];
const MONTHS = ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"];
const SHOTS = TODAY.map((d, i) => ({ d, i })).filter((x) => x.d.photo);

const Cam = () => (
  <svg className="cam" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);
const Strike = () => (
  <svg className="strike" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true"><path d="M2 9 C22 4 42 11 62 6 S100 3 118 8" fill="none" stroke="#f1eee6" strokeWidth="3" strokeLinecap="round" /></svg>
);
const Uline = () => (
  <svg className="uline" viewBox="0 0 300 10" preserveAspectRatio="none" aria-hidden="true"><path d="M3 6 C60 2 110 9 170 5 S260 3 297 6" fill="none" stroke="#f3dc9a" strokeWidth="2.6" strokeLinecap="round" /></svg>
);

/* Section 3 — today's dishes written in chalk, with a photo taped to the board */
export default function TodayBoard() {
  const [active, setActive] = useState(SHOTS.length ? SHOTS[0].i : 0);
  const [date, setDate] = useState("");
  useEffect(() => {
    const t = new Date();
    setDate(`${DAYS[t.getDay()]} ${t.getDate()} ${MONTHS[t.getMonth()]}`);
  }, []);
  const cur = TODAY[active];
  const pick = cur.photo ? active : SHOTS.length ? SHOTS[0].i : -1;

  return (
    <section className="section" id="today">
      <div className="shell board-wide">
        <div className="board reveal">
          <div className="slate slate--two">
            <svg className="slate__doodle chalk-ink" viewBox="0 0 120 70" aria-hidden="true">
              <g fill="none" stroke="#bcd49a" strokeWidth="2.6" strokeLinecap="round">
                <path d="M6 62 C34 50 70 32 114 8" />
                <path d="M28 52 c-8 -10 -4 -18 6 -20 c2 10 -1 16 -6 20z M44 45 c4 -11 13 -14 20 -10 c-6 8 -12 11 -20 10z M58 37 c-7 -10 -3 -18 7 -19 c1 10 -2 15 -7 19z M75 28 c4 -11 13 -13 20 -9 c-6 8 -12 10 -20 9z M90 20 c-6 -9 -2 -16 7 -17 c1 9 -2 13 -7 17z" />
              </g>
              <g fill="#f1eee6"><circle cx="50" cy="56" r="4" /><circle cx="84" cy="36" r="3.4" /></g>
            </svg>
            <div className="chalk-ink">
              <h2 className="slate__title">Σήμερα</h2>
              <svg className="slate__wave" viewBox="0 0 210 18" aria-hidden="true"><path d="M4 11 C30 3 52 16 82 9 S132 3 160 10 S198 15 206 6" fill="none" stroke="#f1eee6" strokeWidth="3.4" strokeLinecap="round" /></svg>
              <p className="slate__date">{date}</p>
              <ul className="slate__list" aria-label="Τα πιάτα της ημέρας">
                {TODAY.map((d, i) => (
                  <li key={d.gr} className={`slate__row${d.out ? " out" : ""}${i === active ? " active" : ""}`} tabIndex={0}
                    onMouseOver={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
                    <span className="name">{d.gr}</span>
                    {d.lent && <span className="lent">νηστίσιμο</span>}
                    {d.photo && <Cam />}
                    <span className="dots" />
                    <span className="price">{d.out ? "τελείωσε!" : d.price}</span>
                    {d.out && <Strike />}
                    <Uline />
                  </li>
                ))}
              </ul>
              <p className="slate__foot">Ρωτήστε μας τι μαγειρέψαμε σήμερα{" "}
                <svg viewBox="0 0 46 22" aria-hidden="true"><path d="M3 16 C14 6 26 6 40 11 M32 4 L41 11 L31 17" fill="none" stroke="#f1eee6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </p>
            </div>
            <div className="taped">
              <span className="tape" /><span className="tape tape--2" />
              <div className="taped__img">
                {SHOTS.map(({ d, i }) => <img key={i} className={i === pick ? "on" : undefined} src={d.photo} alt={d.gr} />)}
              </div>
              <p className="taped__cap chalk-ink" aria-live="polite">{cur.photo ? "↑ " + cur.gr : cur.gr + " — φωτογραφία σύντομα"}</p>
            </div>
          </div>
          <div className="ledge" aria-hidden="true"><span className="stick stick--1" /><span className="stick stick--2" /><span className="stick stick--3" /><span className="eraser" /></div>
        </div>
      </div>
    </section>
  );
}
