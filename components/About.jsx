/* Section 2 — "as it is written on our wall": the three frames from the stone wall */
const FRAMES = [
  { word: "Λαδερά", img: "/images/dish-gemista.jpg", text: "Λαχανικά και όσπρια σιγομαγειρεμένα με έξτρα παρθένο ελαιόλαδο — φασολάκια, γεμιστά, γίγαντες." },
  { word: "Ζυμαρικά", img: "/images/dish-pasta.jpg", text: "Spaghetti, linguini και πέννες με τις δικές μας σάλτσες, φτιαγμένες κάθε πρωί." },
  { word: "Της ώρας", img: "/images/dish-stew.jpg", text: "Ψητά στη σχάρα την ώρα που τα παραγγέλνετε — μπριζόλες, φιλέτα, ψάρια." },
];
const VALUES = ["Έξτρα παρθένο ελαιόλαδο", "Κρέας της περιοχής", "Μαγειρεμένα σήμερα", "Πακέτο & παράδοση"];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <div className="center reveal">
          <p className="eyebrow">Εμείς</p>
          <h2 className="section-title">Όπως είναι γραμμένο <em>στον τοίχο μας</em></h2>
          <img className="ornament draw" src="/assets/crest-short.svg" alt="" />
          <p className="lead" style={{ marginInline: "auto" }}>Παραδοσιακά μαγειρευτά από έμπειρα χέρια, με αγνές πρώτες ύλες και τοπικά προϊόντα. Λαδερά, ζυμαρικά και πιάτα της ώρας — όπως είναι γραμμένα και στον πέτρινο τοίχο μας.</p>
        </div>
        <div className="wf-row">
          {FRAMES.map((f) => (
            <article className="wf reveal" tabIndex={0} key={f.word}>
              <div className="wf__frame"><span className="wf__word">{f.word}</span><img className="wf__img" src={f.img} alt="" /></div>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
        <ul className="s3c__values reveal">
          {VALUES.map((v) => <li key={v}><img src="/assets/fleur-oak.svg" alt="" />{v}</li>)}
        </ul>
      </div>
    </section>
  );
}
