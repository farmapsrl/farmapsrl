import Head from "next/head";
import Link from "next/link";
import farmacie from "../farmacie.json";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/site";
import { isAperta, getOrarioOggi, prossimaApertura, chiusuraFasciaAttuale, orarioStatico } from "../lib/orari";
import { classeZona, zone } from "../lib/tema";
import useMounted from "../lib/useMounted";
import s from "../styles/Home.module.css";

const valori = [
  { titolo: "Relazione", testo: "Sappiamo il nome di chi entra. Ricordiamo le terapie, le allergie, le abitudini. È quello che rende utile una farmacia di prossimità." },
  { titolo: "Preparazione", testo: "Diamo priorità al miglioramento e all'aggiornamento costante. Cerchiamo ogni giorno di dare il migliore servizio al paziente." },
  { titolo: "Territorio", testo: "Ogni sede conosce il quartiere in cui si trova. Quello che offriamo nasce da lì — dalle persone che ci entrano ogni giorno." },
  { titolo: "Stabilità", testo: "Lavoriamo insieme da anni. Ci conosciamo, ci fidiamo. Quella continuità si riflette nel servizio che diamo." },
];

const pillolaZona = { Pavia: s.zonaPv, Milano: s.zonaMi, Piacenza: s.zonaPc };
const cittaBreve = (c) => c.replace(/\s*\((PV|MI|PC)\)/, "");
const tipoEtichetta = { parafarmacia: "Parafarmacia", dispensario: "Dispensario" };

// Nel browser: stato in tempo reale. Durante la generazione della pagina: orario fisso.
function infoSede(f, mounted) {
  if (!mounted) return orarioStatico(f).replace(" / ", " · ");
  if (isAperta(f)) {
    const chiude = chiusuraFasciaAttuale(f);
    return chiude ? `Aperta · chiude alle ${chiude}` : "Aperta";
  }
  const apre = prossimaApertura(f);
  if (apre) return apre;
  return getOrarioOggi(f);
}

export default function ChiSiamo() {
  const mounted = useMounted();

  return (
    <>
      <Head>
        <title>Chi siamo | Gruppo FarmaP</title>
        <meta name="description" content="Il Gruppo FarmaP è una rete di farmacie di prossimità in Emilia-Romagna e Lombardia. Scopri la nostra storia, i nostri valori e le nostre sedi." />
        <meta property="og:image" content={SITE_URL + "/LogoFarmaP.png"} />
      </Head>
      <div className="sito">
        <Nav />
        <main>
          <section className={`contenitore ${s.hero}`}>
            <h1 className={s.titolo}>La salute vicino a te, <em>ogni giorno.</em></h1>
            <div className={s.heroRiga}>
              <p className={s.sottotitolo}>
                <span>Farmacie di quartiere tra Lombardia ed Emilia-Romagna.</span>
                <span>Persone che ti conoscono, servizi pensati per il territorio.</span>
              </p>
              <div className={s.azioni}>
                <Link className="btn btn-primario" href="/sedi">Trova una sede</Link>
                <Link className="btn btn-secondario" href="/servizi">I nostri servizi</Link>
              </div>
            </div>
            <div className={s.zone} aria-label="Dove siamo">
              {zone.map((z) => <span key={z} className={`pillola ${pillolaZona[z]}`}>{z}</span>)}
            </div>
          </section>

          <section className={s.sezione}>
            <div className={`contenitore ${s.valori}`}>
              <div className={s.valoriIntro}>
                <div className="occhiello">I nostri valori</div>
                <h2 className={s.valoriFrase}>Ciò in cui crediamo.</h2>
              </div>
              <div className={s.griglia}>
                {valori.map((v) => (
                  <div key={v.titolo} className={s.valore}>
                    <h3>{v.titolo}</h3>
                    <p>{v.testo}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className={s.sezione}>
            <div className={`contenitore ${s.sedi}`}>
              <div className={s.sediIntro}>
                <div className="occhiello">Le sedi</div>
                <Link className={s.vediTutte} href="/sedi">Mappa e dettagli di tutte le sedi →</Link>
              </div>
              <div className={s.colonne}>
                {zone.map((z) => (
                  <div key={z}>
                    <h3 className={s.zonaTesta}><span className={`segno-zona ${classeZona[z]}`} aria-hidden="true" />{z}</h3>
                    {farmacie.filter((f) => f.provincia === z).map((f) => (
                      <a key={f.slug} className={s.sede} href={"/" + f.slug}>
                        <span className={s.sedeNome}>
                          <span className={`segno-zona ${classeZona[z]}`} aria-hidden="true" />
                          {f.nome}
                          {tipoEtichetta[f.tipo] && <span className={s.tipo}>{tipoEtichetta[f.tipo]}</span>}
                        </span>
                        <span className={s.sedeInfo}>{cittaBreve(f.citta)} · {infoSede(f, mounted)}</span>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
