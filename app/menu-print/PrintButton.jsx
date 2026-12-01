"use client";
export default function PrintButton() {
  return <button className="pill pill--gold" type="button" onClick={() => window.print()}>Αποθήκευση PDF / Εκτύπωση</button>;
}
