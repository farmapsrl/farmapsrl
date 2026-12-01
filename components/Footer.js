import Link from "next/link";

export default function Footer() {
  return (
    <footer className="piede">
      <div className="contenitore piede-riga">
        <div className="piede-testo">
          <strong>Gruppo FarmaP</strong>
          <span>
            Le informazioni contenute in questo sito hanno scopo puramente informativo e non sostituiscono la consulenza medica o farmaceutica professionale. Per diagnosi e terapie rivolgiti sempre a un professionista sanitario.
          </span>
          <span className="piede-legale">
            © {new Date().getFullYear()} FarmaP S.r.l. · Via Privata Cesare Mangili 2, 20124 Milano · P.IVA e C.F. 11936690962
          </span>
        </div>
        <div className="piede-link">
          <Link href="/note-legali">Note legali</Link>
          <a href="https://www.iubenda.com/privacy-policy/71842433" target="_blank" rel="noreferrer">Privacy Policy</a>
          <a href="https://www.iubenda.com/privacy-policy/71842433/cookie-policy" target="_blank" rel="noreferrer">Cookie Policy</a>
          <a href="https://www.linkedin.com/company/farmap-srl/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
