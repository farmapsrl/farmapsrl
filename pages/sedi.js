import Head from "next/head";
import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import farmacie from "../farmacie.json";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/site";
import { IcoPin } from "../components/Icone";
import { isAperta, getOrarioOggi, prossimaApertura, chiusuraFasciaAttuale } from "../lib/orari";
import { classeZona, zone } from "../lib/tema";
import useMounted from "../lib/useMounted";
import s from "../styles/Sedi.module.css";

const Map = dynamic(() => import("../components/Map"), { ssr: false });

function trackEvent(eventName, params) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, params);
  }
}

const urlMappe = (f) => "https://www.google.com/maps/search/" + encodeURIComponent(f.indirizzo);
const telHref = (t) => "tel:" + t.replace(/\s+/g, "");
const cittaBreve = (c) => c.replace(/\s*\((PV|MI|PC)\)/, "");
const tipoEtichetta = { parafarmacia: "Parafarmacia", dispensario: "Dispensario" };

// "08:30–12:30 / 15:30–19:30" → "Oggi 8:30–12:30 · 15:30–19:30"
function orarioOggi(f) {
  const t = getOrarioOggi(f);
  if (t === "Chiusa oggi") return "Oggi chiusa";
  return "Oggi " + t.replace(/\b0(\d)/g, "$1").replace(" / ", " · ");
}

function StatoSede({ f }) {
  if (isAperta(f)) {
    const chiude = chiusuraFasciaAttuale(f);
    return <span className={`${s.statoTesto} ${s.aperta}`}><span className={s.punto} />Aperta{chiude ? ` · chiude alle ${chiude}` : ""}</span>;
  }
  return <span className={`${s.statoTesto} ${s.chiusa}`}><span className={s.punto} />{prossimaApertura(f) || "Chiusa"}</span>;
}

export default function Sedi() {
  const mounted = useMounted();
  const [cerca, setCerca] = useState("");
  const [zona, setZona] = useState("");
  const [attiva, setAttiva] = useState(null);       // sede evidenziata sulla mappa
  const [richiesta, setRichiesta] = useState(null); // sede da centrare sulla mappa

  const testo = cerca.trim().toLowerCase();
  // Calcolata solo quando cambiano ricerca o zona: la mappa si reinquadra solo in quel caso.
  const lista = useMemo(() => farmacie.filter((f) =>
    (!zona || f.provincia === zona) &&
    (!testo || [f.nome, f.citta, f.indirizzo, f.provincia].some((v) => v && v.toLowerCase().includes(testo)))
  ), [zona, testo]);

  const mostraSullaMappa = (e, slug) => {
    if (e.target.closest("a")) return; // i link (nome, telefono, Indicazioni) fanno la loro azione
    setAttiva(slug);
    setRichiesta((r) => ({ slug, n: (r ? r.n : 0) + 1 })); // n cambia sempre: ricentra anche se si riclicca la stessa sede
  };

  return (
    <>
      <Head>
        <title>Le nostre sedi | Gruppo FarmaP</title>
        <meta name="description" content="Trova la farmacia FarmaP più vicina a te. Orari, servizi e contatti di tutte le nostre sedi in Emilia-Romagna e Lombardia." />
        <meta property="og:image" content={SITE_URL + "/LogoFarmaP.png"} />
      </Head>
      <div className="sito">
        <Nav />
        <main>
          <section className={`contenitore ${s.testa}`}>
            <div className="occhiello">Le nostre sedi</div>
            <h1 className="titolo-pagina">La farmacia vicino a te</h1>
            <div className={s.filtri}>
              <label className={s.cerca} htmlFor="cerca-sede">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                <span className="solo-lettori">Cerca una sede</span>
                <input id="cerca-sede" type="search" placeholder="Cerca per città o nome…" value={cerca} onChange={(e) => setCerca(e.target.value)} />
              </label>
              <div className={s.filtri} role="group" aria-label="Filtra per zona">
                <button type="button" className={s.chip} aria-pressed={zona === ""} onClick={() => setZona("")}>Tutte</button>
                {zone.map((z) => (
                  <button key={z} type="button" className={s.chip} aria-pressed={zona === z} onClick={() => setZona(z)}>
                    <span className={`segno-zona ${classeZona[z]}`} aria-hidden="true" />{z}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className={`contenitore ${s.split}`}>
            <div>
              {lista.length === 0 && <p className={s.vuoto}>Nessuna sede trovata.</p>}
              {zone.map((z) => {
                const sedi = lista.filter((f) => f.provincia === z);
                if (sedi.length === 0) return null;
                return (
                  <div key={z}>
                    <h2 className={s.gruppo} style={{ margin: 0 }}>
                      <span className={`segno-zona ${classeZona[z]}`} aria-hidden="true" />{z}
                    </h2>
                    {sedi.map((f) => (
                      <div
                        key={f.slug}
                        className={`${s.voce} ${attiva === f.slug ? s.attiva : ""}`}
                        onMouseEnter={() => setAttiva(f.slug)}
                        onFocus={() => setAttiva(f.slug)}
                        onClick={(e) => mostraSullaMappa(e, f.slug)}
                      >
                        <div className={s.voceAlto}>
                          <a className={s.voceNome} href={"/" + f.slug}>
                            <span className={`segno-zona ${classeZona[f.provincia]}`} aria-hidden="true" />
                            {f.nome}
                          </a>
                          {tipoEtichetta[f.tipo] && <span className={s.tipo}>{tipoEtichetta[f.tipo]}</span>}
                          <span className={s.citta}>{cittaBreve(f.citta)}</span>
                        </div>
                        {mounted && (
                          <div className={s.voceStato}>
                            <StatoSede f={f} />
                            <span>{orarioOggi(f)}</span>
                          </div>
                        )}
                        <div className={s.voceAzioni}>
                          <a className={s.tel} href={telHref(f.telefono)} onClick={() => trackEvent("click_chiama", { farmacia: f.nome, posizione: "sedi" })}>{f.telefono}</a>
                          <a className={s.btnMini} href={urlMappe(f)} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_indicazioni", { farmacia: f.nome, posizione: "sedi" })}>
                            <IcoPin /> Indicazioni
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
            <div className={s.mappa}>
              <Map farmacie={lista} attiva={attiva} richiesta={richiesta} onSeleziona={setAttiva} />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
