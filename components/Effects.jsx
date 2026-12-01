"use client";
import { useEffect } from "react";

/* Page-wide motion that works on plain markup:
   – blocks with .reveal rise in, logo ornaments (.draw) draw themselves when they scroll into view
   – on green sections with data-glow, the ceiling squares light up around the pointer */
export default function Effects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // a clipped ornament has no visible area yet, so we watch its parent block instead
    const kids = new Map();
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      [en.target, ...(kids.get(en.target) || [])].forEach((el) => el.classList.add("in"));
      io.unobserve(en.target);
    }), { threshold: 0, rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    document.querySelectorAll(".draw").forEach((el) => {
      const host = el.parentElement;
      if (!kids.has(host)) { kids.set(host, []); io.observe(host); }
      kids.get(host).push(el);
    });

    const off = [];
    if (!reduced) {
      document.querySelectorAll("[data-glow]").forEach((sec) => {
        let raf = 0, x = 0, y = 0;
        const move = (e) => {
          const r = sec.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top;
          if (!raf) raf = requestAnimationFrame(() => { raf = 0; sec.style.setProperty("--gx", x + "px"); sec.style.setProperty("--gy", y + "px"); });
          sec.classList.add("glow-on");
        };
        const leave = () => sec.classList.remove("glow-on");
        sec.addEventListener("pointermove", move);
        sec.addEventListener("pointerleave", leave);
        off.push(() => { sec.removeEventListener("pointermove", move); sec.removeEventListener("pointerleave", leave); });
      });
    }
    return () => { io.disconnect(); off.forEach((f) => f()); };
  }, []);
  return null;
}
