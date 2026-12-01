import { HERO_LOGO } from "@/lib/logo";
import { TODAY } from "@/lib/data";
import { Fragment } from "react";

/* Section 1 — the room photo, the logo drawing itself, and today's dishes running along the bottom */
export default function Hero() {
  const dishes = TODAY.filter((d) => !d.out);
  const run = (copy) => dishes.map((d, i) => (
    <Fragment key={`${copy}-${i}`}><span>{d.gr}</span><img src="/assets/fleur-oak.svg" alt="" /></Fragment>
  ));
  return (
    <section className="hero" id="top">
      <img className="hero__photo" src="/images/hero-interior.jpg" alt="Η αίθουσα του εστιατορίου με τις ξύλινες κατασκευές οροφής και τον πέτρινο τοίχο" />
      <div className="hero__shade" />
      <div className="hero__fade" />
      <div className="hero__content">
        <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: HERO_LOGO }} />
        <p className="hero__tag after-logo" style={{ animationDelay: "2.4s" }}>Μαγειρεμένα κάθε πρωί, στην καρδιά της Πάτρας</p>
        <div className="hero__actions after-logo" style={{ animationDelay: "2.7s" }}>
          <a className="pill pill--gold" href="#menu">Δείτε το μενού</a>
          <a className="pill pill--line-light" href="#visit">Παραγγελία online</a>
        </div>
      </div>
      <a className="ticker after-logo" href="#today" style={{ animationDelay: "3s" }} aria-label={"Σήμερα στη βιτρίνα: " + dishes.map((d) => d.gr).join(", ")}>
        <span className="ticker__label">Σήμερα στη βιτρίνα</span>
        <span className="ticker__sep" />
        <span className="ticker__window"><span className="ticker__track" aria-hidden="true">{run("a")}{run("b")}</span></span>
        <span className="ticker__more">Όλα →</span>
      </a>
    </section>
  );
}
