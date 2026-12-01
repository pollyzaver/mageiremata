import { PHONE } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="site-footer bg-green">
      <div className="shell">
        <img className="logo" src="/assets/logo-full-cream.svg" alt="ΜΑΓΕΙΡΕΜΑΤΑ" />
        <div className="footer-links">
          <span>Κορίνθου 289, Πάτρα</span>
          <a href={PHONE.href}>{PHONE.label}</a>
          <span><a href="#">Instagram</a> · <a href="#">Facebook</a></span>
        </div>
        <img className="footer-crest draw" src="/assets/crest-gold.svg" alt="" />
        <p className="copyright">© 2026 ΜΑΓΕΙΡΕΜΑΤΑ · Σπιτικά φαγητά στην Πάτρα</p>
      </div>
    </footer>
  );
}
