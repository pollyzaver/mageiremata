import "../styles/print-menu.css";
import { MENU } from "@/lib/data";
import MenuRow from "@/components/MenuRow";
import PrintButton from "./PrintButton";

export const metadata = { title: "ΜΑΓΕΙΡΕΜΑΤΑ — Μενού (PDF)" };

/* The classic menu card as an A4 sheet — "Save as PDF" in the print dialog gives a one-page PDF */
export default function MenuPrint() {
  return (
    <div className="print-page">
      <div className="print-bar">
        <span>Το μενού σε A4 · Menu as A4</span>
        <PrintButton />
        <a className="pill pill--line-light" href="/#menu">← Πίσω</a>
      </div>
      <div className="sheet"><div className="mc-in">
        <img className="mc-logo" src="/assets/logo-plaque-charcoal.svg" alt="ΜΑΓΕΙΡΕΜΑΤΑ" />
        <p className="eyebrow center" style={{ marginTop: "3mm" }}>Το μενού · Ελληνική κουζίνα</p>
        <div className="mc-cols">
          {Object.keys(MENU).map((k) => (
            <div className="mc-cat" key={k}>
              <h3><img src="/assets/fleur.svg" alt="" />{MENU[k].label}</h3>
              {MENU[k].note ? <p className="note">{MENU[k].note}</p> : null}
              {MENU[k].items.map((r) => <MenuRow key={r[0]} row={r} />)}
            </div>
          ))}
        </div>
        <div className="mc-foot"><span>* κατεψυγμένο προϊόν · Οι τιμές περιλαμβάνουν ΦΠΑ · Το μενού αλλάζει καθημερινά</span><span>Κορίνθου 289, Πάτρα · 2610 240003</span></div>
      </div></div>
    </div>
  );
}
