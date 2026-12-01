import Head from "next/head";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/site";
import p from "../styles/Pagine.module.css";

const voci = [
  { label: "Ragione sociale", valore: "FarmaP Srl" },
  { label: "P.IVA", valore: "11936690962" },
  { label: "Codice fiscale", valore: "11936690962" },
  { label: "Sede legale", valore: "Via Privata Cesare Mangili 2, 20124 Milano" },
  { label: "Email", valore: "info@farmaciagiardino.it" },
  { label: "PEC", valore: "farmap@legalmail.it" },
  { label: "REA", valore: "MI-2631718" },
  { label: "Capitale sociale", valore: "€ 10.000,00 i.v." },
];

export default function NoteLegali() {
  return (
    <>
      <Head>
        <title>Note legali | Gruppo FarmaP</title>
        <meta name="description" content="Note legali, dati societari e informazioni sulla proprietà intellettuale del Gruppo FarmaP." />
        <meta property="og:image" content={SITE_URL + "/LogoFarmaP.png"} />
      </Head>
      <div className="sito">
        <Nav />
        <main>
          <section className={`contenitore ${p.testa}`}>
            <h1 className="titolo-pagina">Note legali</h1>
          </section>
          <section className={`contenitore ${p.corpo}`}>
            <div className={p.blocco}>
              <div className="occhiello">Dati societari</div>
              <dl className={p.dati}>
                {voci.map(({ label, valore }) => (
                  <div key={label} style={{ display: "contents" }}>
                    <dt>{label}</dt>
                    <dd>{valore}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className={p.blocco}>
              <div className="occhiello">Titolare del sito</div>
              <p className={p.paragrafo}>
                Il presente sito è di proprietà di FarmaP Srl. I contenuti pubblicati hanno scopo puramente informativo e non costituiscono consulenza medica o farmaceutica professionale. Per diagnosi, terapie e consigli personalizzati rivolgiti sempre al tuo medico o al nostro farmacista.
              </p>
            </div>
            <div className={p.blocco}>
              <div className="occhiello">Proprietà intellettuale</div>
              <p className={p.paragrafo}>
                Tutti i contenuti presenti su questo sito — testi, immagini, loghi e materiali grafici — sono di proprietà di FarmaP Srl o utilizzati su licenza. È vietata la riproduzione, anche parziale, senza autorizzazione scritta.
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
