import { ADDRESS, PHONE } from "@/lib/nav";
import { RATING } from "@/lib/data";

/* Section 6 — visit, take-away and delivery */
export default function Visit() {
  return (
    <section className="section bg-cream-pattern" id="visit">
      <div className="shell visit-grid">
        <div className="arch reveal"><img src="/images/facade.jpg" alt="Η πρόσοψη του εστιατορίου στην οδό Κορίνθου" /></div>
        <div className="reveal">
          <p className="eyebrow">Επισκεφθείτε μας</p>
          <h2 className="section-title">Στο τραπέζι, σε πακέτο <em>ή στην πόρτα σας</em></h2>
          <img className="ornament draw" src="/assets/crest-short.svg" alt="" />
          <div className="facts">
            <div className="fact"><span>Διεύθυνση</span><span>{ADDRESS}</span></div>
            <div className="fact"><span>Ωράριο</span><span>Από 11:30 — [ΩΡΑ ΚΛΕΙΣΙΜΑΤΟΣ]</span></div>
            <div className="fact"><span>Τηλέφωνο</span><a href={PHONE.href}>{PHONE.label}</a></div>
          </div>
          <div className="actions">
            <a className="pill pill--green" href="#">Παραγγελία online</a>
            <a className="pill pill--line-dark" href={RATING.url} target="_blank" rel="noopener">Google Maps</a>
          </div>
        </div>
      </div>
    </section>
  );
}
