"use client";
import { useEffect, useRef, useState } from "react";
import { REVIEWS, RATING } from "@/lib/data";

const TILT = [-3, 2, -1.5, 3, -2.5, 1.5];
const TABLES = [7, 3, 12, 5, 9, 4];
const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

/* Section 5 — reviews as order slips hanging on the kitchen rail; they are hung one by one when the section scrolls in */
export default function Reviews() {
  const ref = useRef(null);
  const [phase, setPhase] = useState("");
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      setPhase("in");
      setTimeout(() => setPhase("hung"), 2200);
    }, { threshold: 0.25 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const list = REVIEWS.slice(0, 4);

  return (
    <section className="section reviews-rail on-green" id="reviews" data-glow>
      <div className="lit" aria-hidden="true" />
      <div className="shell center">
        <p className="eyebrow">Κριτικές</p>
        <h2 className="section-title">Τι λέει <em>η Πάτρα</em></h2>
        <div className="rail-wrap">
          <div className="rail" aria-hidden="true"><i /><i /></div>
          <div className={`slips${phase ? " " + phase : ""}`} ref={ref} aria-label="Κριτικές επισκεπτών">
            {list.map((r, i) => (
              <figure className="slip" key={i} style={{ "--r": `${TILT[i]}deg`, "--i": i }}>
                <div className="slip__head"><span>Τραπέζι {TABLES[i]}</span><span>#0{41 + i}</span></div>
                <hr className="slip__rule" />
                <blockquote className="slip__text">{r.text}</blockquote>
                <figcaption className="slip__by"><span>{r.name}</span><span className="slip__stars" aria-label={`${r.stars || 5} από 5`}>{stars(r.stars || 5)}</span></figcaption>
              </figure>
            ))}
            <div className="slip slip--total" style={{ "--r": "2deg", "--i": list.length }}>
              <div className="slip__head"><span>Λογαριασμός</span><span>Google</span></div>
              <hr className="slip__rule" />
              <div>ΣΥΝΟΛΟ</div>
              <div className="slip__big">{RATING.score}</div>
              <div className="slip__stars">★★★★★</div>
              <div style={{ marginTop: 8 }}>{RATING.count} κριτικές</div>
              <hr className="slip__rule" />
              <div>ΕΥΧΑΡΙΣΤΟΥΜΕ!</div>
              <a href={RATING.url} target="_blank" rel="noopener">Όλες οι κριτικές →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
