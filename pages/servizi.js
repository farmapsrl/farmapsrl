import Head from "next/head";
import { useState, useEffect, useRef } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/site";
import farmacie from "../farmacie.json";
import descrizioni, { sottoservizi } from "../data/descrizioni";
import { categorie, normalizza, suPrenotazione } from "../data/categorie";
import { IcoX, IcoCategoria } from "../components/Icone";
import { classeZona, coloreCategoria, zone } from "../lib/tema";
import s from "../styles/Servizi.module.css";

const sediPer = (nome) => farmacie.filter((f) => (f.servizi || []).some((x) => normalizza(x.nome) === nome));
const classeCat = (titolo) => `cat-${coloreCategoria[titolo] || "altri"}`;

// Categorie con almeno un servizio offerto da qualche sede (i servizi senza sedi non si mostrano).
const categorieAttive = categorie
  .map((c) => ({ ...c, servizi: c.servizi.filter((n) => sediPer(n).length > 0) }))
  .filter((c) => c.servizi.length > 0);

function FinestraServizio({ nome, onChiudi }) {
  const chiudiRef = useRef(null);
  useEffect(() => { chiudiRef.current?.focus(); }, []);
  const cat = categorie.find((c) => c.servizi.includes(nome));
  const voci = sottoservizi[nome];
  const testo = descrizioni[nome] || (voci ? null : "Contattaci per informazioni dettagliate su questo servizio.");
  const sedi = sediPer(nome);

  return (
    <div className="velo" onClick={onChiudi}>
      <div className={`finestra ${classeCat(cat?.titolo)}`} role="dialog" aria-modal="true" aria-labelledby="titolo-servizio" onClick={(e) => e.stopPropagation()}>
        <button ref={chiudiRef} type="button" className="finestra-chiudi" onClick={onChiudi} aria-label="Chiudi"><IcoX /></button>
        <div className="finestra-testa">
          <span className="finestra-icona"><IcoCategoria titolo={cat?.titolo} size={20} /></span>
          <div>
            <div className="finestra-categoria">{cat ? cat.titolo : "Servizio"}</div>
            <h2 id="titolo-servizio" className="finestra-titolo">{nome}</h2>
            {suPrenotazione.includes(nome) && <div style={{ marginTop: 8 }}><span className="su-prenotazione">Su prenotazione</span></div>}
          </div>
        </div>
        <div className="finestra-corpo">
          {testo && testo.split("\n\n").map((par, i) => <p key={i}>{par.trim()}</p>)}
          {voci && voci.map((v) => (
            <details key={v.nome} className="voce-espandibile">
              <summary>
                <span>{v.nome}{v.regioni && <span style={{ fontWeight: 400, color: "var(--testo-2)" }}> (solo {v.regioni.join(", ")})</span>}</span>
              </summary>
              <div>{(v.descrizione || "Descrizione non ancora disponibile.").replace(/\n\n\s*/g, "\n\n")}</div>
            </details>
          ))}
        </div>
        <div className="finestra-sezione">
          <small>Disponibile in</small>
          {zone.map((z) => {
            const lista = sedi.filter((f) => f.provincia === z);
            if (lista.length === 0) return null;
            return (
              <div key={z}>
                <div className={s.zonaTesta}><span className={`segno-zona ${classeZona[z]}`} aria-hidden="true" />{z}</div>
                <div className="elenco-chip">
                  {lista.map((f) => <a key={f.slug} href={"/" + f.slug}>{f.nome}</a>)}
                </div>
              </div>
            );
          })}
        </div>
        <div className="finestra-avvertenza">
          Le informazioni su questo servizio hanno scopo puramente informativo e non sostituiscono il parere del medico o del farmacista.
        </div>
      </div>
    </div>
  );
}

export default function Servizi() {
  const [modal, setModal] = useState(null);
  const [categoria, setCategoria] = useState("");
  const [cerca, setCerca] = useState("");
  const ultimoServizio = useRef(null);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e) => { if (e.key === "Escape") setModal(null); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const origine = ultimoServizio.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      origine?.focus();
    };
  }, [modal]);

  const testo = cerca.trim().toLowerCase();
  const visibili = categorieAttive
    .filter((c) => !categoria || c.titolo === categoria)
    .map((c) => ({ ...c, servizi: c.servizi.filter((n) => !testo || n.toLowerCase().includes(testo)) }))
    .filter((c) => c.servizi.length > 0);

  return (
    <>
      <Head>
        <title>Servizi | Gruppo FarmaP</title>
        <meta name="description" content="Scopri tutti i servizi offerti dalle farmacie del Gruppo FarmaP: analisi, esami, vaccinazioni, servizi al cittadino e molto altro." />
        <meta property="og:image" content={SITE_URL + "/LogoFarmaP.png"} />
      </Head>
      <div className="sito">
        {modal && <FinestraServizio nome={modal} onChiudi={() => setModal(null)} />}
        <Nav />
        <main>
          <section className={`contenitore ${s.testa}`}>
            <h1 className="titolo-pagina">I nostri servizi</h1>
            <p className={s.intro}>
              <span>La farmacia è il primo punto di contatto con il sistema sanitario.</span>
              <span>Ci impegniamo a rendere accessibili esami, analisi e prestazioni che spesso richiedono lunghe attese o spostamenti — vicino a casa, nel minor tempo possibile.</span>
            </p>
            <div className={s.filtri}>
              <label className={s.cerca} htmlFor="cerca-servizio">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                <span className="solo-lettori">Cerca un servizio</span>
                <input id="cerca-servizio" type="search" placeholder="Cerca un servizio…" value={cerca} onChange={(e) => setCerca(e.target.value)} />
              </label>
              <div className={s.filtri} role="group" aria-label="Filtra per categoria">
                <button type="button" className={`${s.chip} ${s.chipTutti}`} aria-pressed={categoria === ""} onClick={() => setCategoria("")}>Tutti</button>
                {categorieAttive.map((c) => (
                  <button key={c.titolo} type="button" className={`${s.chip} ${classeCat(c.titolo)}`} aria-pressed={categoria === c.titolo} onClick={() => setCategoria(c.titolo)}>
                    <span className={s.pallino} aria-hidden="true" />{c.titolo}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="contenitore">
            {visibili.length === 0 ? (
              <p className={s.vuoto}>Nessun servizio trovato.</p>
            ) : (
              <div className={s.categorie}>
                {visibili.map((c) => (
                  <div key={c.titolo} className={classeCat(c.titolo)}>
                    <div className={s.catTesta}>
                      <span className={s.catIcona}><IcoCategoria titolo={c.titolo} /></span>
                      <h2 className={s.catNome}>{c.titolo}</h2>
                    </div>
                    {c.servizi.map((nome) => (
                      <button
                        key={nome}
                        type="button"
                        className={s.servizio}
                        onClick={(e) => { ultimoServizio.current = e.currentTarget; setModal(nome); }}
                      >
                        <span className={s.servizioNome}>
                          {nome}
                          {suPrenotazione.includes(nome) && <span className="su-prenotazione">Su prenotazione</span>}
                        </span>
                        <span className={s.freccia} aria-hidden="true">→</span>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
