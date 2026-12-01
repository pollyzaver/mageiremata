"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { MENU } from "@/lib/data";
import MenuRow from "./MenuRow";

const KEYS = Object.keys(MENU);

const Front = () => (
  <div className="cover">
    <img className="logo" src="/assets/logo-full-cream.svg" alt="ΜΑΓΕΙΡΕΜΑΤΑ" />
    <h3>Το μενού</h3>
    <p>Ελληνική κουζίνα · Σπιτικά φαγητά</p>
    <img className="crest" src="/assets/crest-short.svg" alt="" />
    <span className="hint">ανοίξτε το μενού →</span>
  </div>
);
const Back = () => (
  <div className="cover cover--back">
    <img className="logo" src="/assets/logo-plaque-cream.svg" alt="ΜΑΓΕΙΡΕΜΑΤΑ" style={{ width: "60cqw" }} />
    <div className="bubble">Το μενού μας αλλάζει καθημερινά με σκοπό τη σωστή διατροφή σας!</div>
    <div className="facts">Κορίνθου 289, Πάτρα<br />2610 240003<br />Ανοιχτά από 11:30</div>
    <p style={{ marginTop: "3cqh" }}>* κατεψυγμένο προϊόν</p>
  </div>
);
const CatPage = ({ k, n }) => (
  <div className="page">
    <h3 className="page__cat"><img src="/assets/fleur.svg" alt="" />{MENU[k].label}</h3>
    <p className="page__note">{MENU[k].note || " "}</p>
    {MENU[k].items.map((r) => <MenuRow key={r[0]} row={r} />)}
    <img className="page__sprig" src="/assets/crest-short.svg" alt="" />
    <span className="page__num">— {n} —</span>
  </div>
);
const PAGES = [<Front key="front" />, ...KEYS.map((k, i) => <CatPage key={k} k={k} n={i + 1} />), <Back key="back" />];

/* Section 4 — the menu as a book: click a page, use the arrows/dots, arrow keys or swipe.
   On phones (≤820px) it shows one page at a time. */
export default function MenuBook() {
  const [single, setSingle] = useState(false);
  const [turned, setTurned] = useState(0);
  const [moving, setMoving] = useState(-1);
  const bookRef = useRef(null);
  const swiped = useRef(false);
  const sx = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const on = () => setSingle(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const leaves = single ? PAGES.map((p) => [p]) : Array.from({ length: Math.ceil(PAGES.length / 2) }, (_, k) => [PAGES[2 * k], PAGES[2 * k + 1] || null]);
  const maxTurn = single ? leaves.length - 1 : leaves.length;
  const t = Math.min(turned, maxTurn);

  const go = useCallback((next) => {
    const v = Math.max(0, Math.min(maxTurn, next));
    if (v === t) return;
    setMoving(v > t ? t : v); // the leaf that flips
    setTurned(v);
    setTimeout(() => setMoving(-1), 900);
  }, [t, maxTurn]);

  // shrink a page's text a little if its dishes don't fit above the page number
  const fitPages = useCallback(() => {
    const book = bookRef.current; if (!book) return;
    book.querySelectorAll(".page").forEach((p) => {
      const rows = p.querySelectorAll(".mrow"); if (!rows.length) return;
      const num = p.querySelector(".page__num"), sprig = p.querySelector(".page__sprig");
      let f = 1; p.style.setProperty("--fit", f);
      if (sprig) sprig.style.display = "";
      const over = () => rows[rows.length - 1].getBoundingClientRect().bottom > num.getBoundingClientRect().top - 6;
      if (sprig && over()) sprig.style.display = "none";
      while (over() && f > 0.62) { f -= 0.03; p.style.setProperty("--fit", f.toFixed(2)); }
    });
  }, []);
  useLayoutEffect(() => { fitPages(); }, [single, fitPages]);
  useEffect(() => {
    let tm;
    const onResize = () => { clearTimeout(tm); tm = setTimeout(fitPages, 150); };
    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPages);
    return () => window.removeEventListener("resize", onResize);
  }, [fitPages]);

  const onKey = (e) => {
    if (e.key === "ArrowRight") { go(t + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { go(t - 1); e.preventDefault(); }
  };

  return (
    <section className="section menu-section" id="menu">
      <div className="shell">
        <div className="book-head"><p className="eyebrow">Το μενού</p><h2 className="section-title">Από την κουζίνα <em>μας</em></h2></div>
        <div className="book-stage">
          <button className="book-nav book-nav--prev" type="button" aria-label="Προηγούμενη σελίδα" disabled={t === 0} onClick={() => go(t - 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
          <div className="book" ref={bookRef} tabIndex={0} aria-label="Το μενού — βιβλίο, γυρίστε σελίδα με τα βέλη" onKeyDown={onKey}
            onPointerDown={(e) => { sx.current = e.clientX; }}
            onPointerUp={(e) => { if (sx.current !== null && Math.abs(e.clientX - sx.current) > 50) { swiped.current = true; go(t + (e.clientX < sx.current ? 1 : -1)); } sx.current = null; }}>
            <div className="book__base" aria-hidden="true" />
            <div className="book__left" aria-hidden="true"><div className="endpaper"><span>Καλή όρεξη!</span></div></div>
            {leaves.map((faces, k) => {
              const isTurned = k < t;
              // pages stacked like paper: turned ones pile on the left, the rest on the right; a moving leaf sits above both
              const z = k === moving ? leaves.length + 5 : isTurned ? k + 1 : leaves.length - k + 1;
              return (
                <div key={`${single ? "s" : "d"}${k}`} className={`leaf${isTurned ? " turned" : ""}${k === moving ? " turning" : ""}`} style={{ zIndex: z }}
                  onClick={() => { if (swiped.current) { swiped.current = false; return; } go(isTurned ? t - 1 : t + 1); }}>
                  <div className="face face--front">{faces[0]}</div>
                  {!single && <div className="face face--back">{faces[1]}</div>}
                </div>
              );
            })}
          </div>
          <button className="book-nav book-nav--next" type="button" aria-label="Επόμενη σελίδα" disabled={t >= maxTurn} onClick={() => go(t + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div className="book-bar">
          <div className="book-dots">
            {Array.from({ length: maxTurn + 1 }, (_, i) => (
              <button key={i} type="button" aria-label={`Σελίδα ${i + 1}`} aria-current={i === t} onClick={() => go(i)} />
            ))}
          </div>
          <a className="pill pill--gold" href="/menu-print" target="_blank" rel="noopener">Μενού σε PDF</a>
        </div>
      </div>
    </section>
  );
}
