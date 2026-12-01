"use client";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/nav";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("el");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // language switch — placeholder until the English texts are written
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const links = NAV.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="shell">
          <a className="brand" href="#top" aria-label="ΜΑΓΕΙΡΕΜΑΤΑ — αρχική"><img src="/assets/logo-plaque-cream.svg" alt="ΜΑΓΕΙΡΕΜΑΤΑ" /></a>
          <nav className="nav" aria-label="Κύριο μενού">{links}</nav>
          <div className="header-right">
            <div className="lang">
              <button type="button" aria-pressed={lang === "el"} onClick={() => setLang("el")}>EL</button>
              <span>/</span>
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            </div>
            <a className="header-cta" href="#visit">Παραγγελία</a>
            <button className="burger" type="button" aria-label="Μενού πλοήγησης" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </header>
      <nav className={`mobile-nav${open ? " open" : ""}`} aria-label="Μενού κινητού">
        {links}
        <a href="#visit" onClick={() => setOpen(false)}>Παραγγελία</a>
      </nav>
    </>
  );
}
