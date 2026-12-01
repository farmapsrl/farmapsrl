import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import farmacie from "../farmacie.json";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import descrizioni, { sottoservizi, descrizioniRegionali } from "../data/descrizioni";
import { categorie, normalizza, suPrenotazione } from "../data/categorie";
import { IcoPin, IcoPhone, IcoClock, IcoMail, IcoChat, IcoX, IcoCategoria, IcoInstagram, IcoFacebook } from "../components/Icone";
import { isAperta, prossimaApertura, chiusuraFasciaAttuale, buildOpeningHours } from "../lib/orari";
import { classeZona, coloreCategoria } from "../lib/tema";
import { SITE_URL } from "../lib/site";
import useMounted from "../lib/useMounted";
import s from "../styles/Farmacia.module.css";

function trackEvent(eventName, params) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, params);
  }
}

export async function getStaticPaths() {
  const paths = farmacie.map((f) => ({ params: { slug: f.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const farmacia = farmacie.find((f) => f.slug === params.slug);
  return { props: { farmacia } };
}

// "Farmacia Giardino, Viale Ludovico il Moro 43, 27100 Pavia" → "Viale Ludovico il Moro 43, 27100 Pavia"
const indirizzoBreve = (f) => f.indirizzo.split(", ").slice(1).join(", ");
const urlMappe = (f) => "https://www.google.com/maps/search/" + encodeURIComponent(f.indirizzo);
const telHref = (t) => "tel:" + t.replace(/\s+/g, "");
const categoriaDi = (nome) => categorie.find((c) => c.servizi.includes(normalizza(nome)));

function Stato({ farmacia }) {
  if (isAperta(farmacia)) {
    const chiude = chiusuraFasciaAttuale(farmacia);
    return <span className="stato aperta"><span className="punto" />Aperta ora{chiude ? ` · chiude alle ${chiude}` : ""}</span>;
  }
  const apre = prossimaApertura(farmacia);
  return <span className="stato chiusa"><span className="punto" />Chiusa{apre ? ` · ${apre.charAt(0).toLowerCase()}${apre.slice(1)}` : ""}</span>;
}

function FinestraServizio({ nome, farmacia, waNumero, onChiudi }) {
  const chiudiRef = useRef(null);
  useEffect(() => { chiudiRef.current?.focus(); }, []);

  const cat = categoriaDi(nome);
  const servizio = farmacia.servizi.find((x) => x.nome === nome);
  // Se c'è un testo per la regione della farmacia, mostra solo quello al posto dei sottoservizi regionali.
  const regionale = descrizioniRegionali[nome] ? descrizioniRegionali[nome][farmacia.regione] : null;
  const voci = sottoservizi[nome] && !regionale
    ? sottoservizi[nome].filter((v) => !v.regioni || v.regioni.includes(farmacia.regione))
    : null;
  const testo = voci ? descrizioni[nome] : (regionale || descrizioni[nome] || "Contattaci per informazioni dettagliate su questo servizio.");
  const altre = farmacie.filter((f) => f.slug !== farmacia.slug && f.servizi && f.servizi.some((x) => x.nome === nome));

  return (
    <div className="velo" onClick={onChiudi}>
      <div className={`finestra cat-${coloreCategoria[cat?.titolo] || "altri"}`} role="dialog" aria-modal="true" aria-labelledby="titolo-servizio" onClick={(e) => e.stopPropagation()}>
        <button ref={chiudiRef} type="button" className="finestra-chiudi" onClick={onChiudi} aria-label="Chiudi"><IcoX /></button>
        <div className="finestra-testa">
          <span className="finestra-icona"><IcoCategoria titolo={cat?.titolo} size={20} /></span>
          <div>
            <div className="finestra-categoria">{cat ? cat.titolo : "Servizio"}</div>
            <h2 id="titolo-servizio" className="finestra-titolo">{nome}</h2>
            {suPrenotazione.includes(normalizza(nome)) && <div style={{ marginTop: 8 }}><span className="su-prenotazione">Su prenotazione</span></div>}
          </div>
        </div>
        <div className="finestra-corpo">
          {testo && testo.split("\n\n").map((par, i) => <p key={i}>{par.trim()}</p>)}
          {voci && voci.map((v) => (
            <details key={v.nome} className="voce-espandibile">
              <summary>{v.nome}</summary>
              <div>{(v.descrizione || "Descrizione non ancora disponibile.").replace(/\n\n\s*/g, "\n\n")}</div>
            </details>
          ))}
          {servizio?.dettagli && (
            <div>
              <strong style={{ fontSize: 14, fontWeight: 600 }}>Disponibile in questa sede</strong>
              <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>
                {servizio.dettagli.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          )}
        </div>
        {altre.length > 0 && (
          <div className="finestra-sezione">
            <small>Disponibile anche in</small>
            <div className="elenco-chip">
              {altre.map((f) => <a key={f.slug} href={"/" + f.slug}>{f.nome}</a>)}
            </div>
          </div>
        )}
        <div className="finestra-azioni">
          <a className="btn btn-primario" href={telHref(farmacia.telefono)} onClick={() => trackEvent("click_chiama", { farmacia: farmacia.nome, posizione: "modal" })}>
            <IcoPhone size={15} /> Chiama per informazioni
          </a>
          {waNumero && (
            <a className="btn btn-secondario" href={"https://wa.me/" + waNumero} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_whatsapp", { farmacia: farmacia.nome, posizione: "modal" })}>
              <IcoChat size={15} /> WhatsApp
            </a>
          )}
          {farmacia.email && (
            <a className="btn btn-secondario" href={"mailto:" + farmacia.email} onClick={() => trackEvent("click_email", { farmacia: farmacia.nome, posizione: "modal" })}>
              <IcoMail size={15} /> Email
            </a>
          )}
        </div>
        <div className="finestra-avvertenza">
          Le informazioni su questo servizio hanno scopo puramente informativo e non sostituiscono il parere del medico o del farmacista.
        </div>
      </div>
    </div>
  );
}

export default function PaginaFarmacia({ farmacia }) {
  const mounted = useMounted();
  const [modal, setModal] = useState(null);
  const [scheda, setScheda] = useState("servizi");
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

  const haServizi = farmacia.servizi && farmacia.servizi.length > 0;
  const haCosmetici = farmacia.cosmetici && farmacia.cosmetici.length > 0;
  // Sedi senza servizi ma con cosmetici (es. la parafarmacia): si mostrano direttamente i marchi.
  const schedaAttiva = !haServizi && haCosmetici ? "cosmetici" : scheda;
  // "whatsapp": false = WhatsApp non attivo; se assente si usa il telefono (WhatsApp Business su fisso).
  const waNumero = farmacia.whatsapp === false ? null : (farmacia.whatsapp || farmacia.telefono).replace(/\s+/g, "").replace("+", "");
  const tipo = { parafarmacia: "Parafarmacia", dispensario: "Dispensario" }[farmacia.tipo] || "Farmacia";
  const dispensario = farmacie.find((f) => f.tipo === "dispensario" && f.farmaciaDiRiferimento === farmacia.slug);
  const riferimento = farmacia.farmaciaDiRiferimento ? farmacie.find((f) => f.slug === farmacia.farmaciaDiRiferimento) : null;
  const cap = (farmacia.indirizzo.match(/\b\d{5}\b/) || [])[0];

  const titolo = `${farmacia.nome} - ${farmacia.citta} | Gruppo FarmaP`;
  const descrizione = haServizi
    ? `${farmacia.nome} a ${farmacia.citta}. Orari, servizi e contatti. ${farmacia.servizi.slice(0, 3).map((x) => x.nome).join(", ")} e molto altro. ${tipo} di prossimità del Gruppo FarmaP.`
    : `${farmacia.nome} a ${farmacia.citta}. Orari, contatti e indicazioni. ${tipo} di prossimità del Gruppo FarmaP.`;

  return (
    <>
      <Head>
        <title>{titolo}</title>
        <meta name="description" content={descrizione} />
        <meta property="og:title" content={titolo} />
        <meta property="og:description" content={descrizione} />
        <meta property="og:type" content="local.business" />
        <meta property="og:image" content={SITE_URL + "/LogoFarmaP.png"} />
        <meta name="robots" content="index, follow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Pharmacy",
              "name": farmacia.nome,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": farmacia.indirizzo.split(", ").slice(1, -1).join(", "),
                "addressLocality": farmacia.citta,
                "addressRegion": farmacia.provincia,
                ...(cap ? { "postalCode": cap } : {}),
                "addressCountry": "IT"
              },
              ...(farmacia.lat && farmacia.lng ? { "geo": { "@type": "GeoCoordinates", "latitude": farmacia.lat, "longitude": farmacia.lng } } : {}),
              "telephone": farmacia.telefono,
              ...(farmacia.email ? { "email": farmacia.email } : {}),
              "openingHours": buildOpeningHours(farmacia.orarioApertura),
              "url": `${SITE_URL}/${farmacia.slug}`
            })
          }}
        />
      </Head>

      <div className="sito">
        {modal && <FinestraServizio nome={modal} farmacia={farmacia} waNumero={waNumero} onChiudi={() => setModal(null)} />}

        <Nav />
        <main>
          <section className={`contenitore ${s.testa}`}>
            <Link className={s.indietro} href="/sedi">← Tutte le sedi</Link>
            <h1 className={`titolo-pagina ${s.titolo}`}>
              <span className={`segno-zona grande ${classeZona[farmacia.provincia] || ""}`} aria-hidden="true" />
              {farmacia.nome}
            </h1>
            <div className={s.meta}>
              {mounted && <Stato farmacia={farmacia} />}
              {farmacia.distributoreH24 && <span className={`pillola ${s.h24}`}><IcoClock /> Distributore H24</span>}
              <a className={s.indirizzo} href={urlMappe(farmacia)} target="_blank" rel="noreferrer">{indirizzoBreve(farmacia)}</a>
            </div>
            <div className={s.azioni}>
              <a className="btn btn-primario" href={urlMappe(farmacia)} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_indicazioni", { farmacia: farmacia.nome })}>
                <IcoPin size={15} /> Indicazioni
              </a>
              <a className="btn btn-secondario" href={telHref(farmacia.telefono)} onClick={() => trackEvent("click_chiama", { farmacia: farmacia.nome, posizione: "header" })}>
                <IcoPhone size={15} /> Chiama
              </a>
              {waNumero && (
                <a className="btn btn-secondario" href={"https://wa.me/" + waNumero} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_whatsapp", { farmacia: farmacia.nome, posizione: "header" })}>
                  <IcoChat size={15} /> WhatsApp
                </a>
              )}
              {farmacia.email && (
                <a className="btn btn-secondario" href={"mailto:" + farmacia.email} onClick={() => trackEvent("click_email", { farmacia: farmacia.nome, posizione: "header" })}>
                  <IcoMail size={15} /> Email
                </a>
              )}
              {farmacia.social?.facebook && (
                <a className="btn btn-secondario" href={farmacia.social.facebook} target="_blank" rel="noreferrer"><IcoFacebook size={15} /> Facebook</a>
              )}
              {farmacia.social?.instagram && (
                <a className="btn btn-secondario" href={farmacia.social.instagram} target="_blank" rel="noreferrer"><IcoInstagram size={15} /> Instagram</a>
              )}
            </div>
          </section>

          <section className={s.info} aria-label="Orari e contatti">
            <div className={`contenitore ${s.infoRiga}`}>
              <div className={s.cella}>
                <span className={s.cellaIcona}><IcoClock size={18} /></span>
                <div>
                  <span className={s.cellaEtichetta}>Orari</span>
                  <dl className={s.orari}>
                    {(farmacia.orari || []).map(([giorno, ore]) => (
                      <div key={giorno} style={{ display: "contents" }}>
                        <dt>{giorno}</dt>
                        <dd className={ore === "Chiusa" ? s.chiusa : undefined}>{ore.replace(" / ", " · ")}</dd>
                      </div>
                    ))}
                  </dl>
                  {farmacia.notaOrari && <div className={s.notaOrari}>{farmacia.notaOrari}</div>}
                </div>
              </div>
              <div className={s.cella}>
                <span className={s.cellaIcona}><IcoPhone size={18} /></span>
                <div>
                  <span className={s.cellaEtichetta}>Telefono{waNumero ? " e WhatsApp" : ""}</span>
                  <a className={s.cellaValore} href={telHref(farmacia.telefono)} onClick={() => trackEvent("click_chiama", { farmacia: farmacia.nome, posizione: "info" })}>
                    {farmacia.telefono.replace("+39 ", "")}
                  </a>
                </div>
              </div>
              {farmacia.email ? (
                <div className={s.cella}>
                  <span className={s.cellaIcona}><IcoMail size={18} /></span>
                  <div>
                    <span className={s.cellaEtichetta}>Email</span>
                    <a className={s.cellaValore} href={"mailto:" + farmacia.email} onClick={() => trackEvent("click_email", { farmacia: farmacia.nome, posizione: "info" })}>{farmacia.email}</a>
                  </div>
                </div>
              ) : (
                <div className={s.cella}>
                  <span className={s.cellaIcona}><IcoPin size={18} /></span>
                  <div>
                    <span className={s.cellaEtichetta}>Indirizzo</span>
                    <a className={s.cellaValore} href={urlMappe(farmacia)} target="_blank" rel="noreferrer">{indirizzoBreve(farmacia)}</a>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className={`contenitore ${s.corpo}`}>
            {riferimento && (
              <div className={s.riquadro}>
                <div><span>Dispensario gestito da</span><strong>{riferimento.nome}</strong></div>
                <a className="btn btn-secondario" href={"/" + riferimento.slug}>Vai alla farmacia →</a>
              </div>
            )}

            {haServizi && haCosmetici ? (
              <div className={s.schede} role="tablist" aria-label="Contenuti della sede">
                <button type="button" role="tab" className={s.scheda} aria-selected={schedaAttiva === "servizi"} onClick={() => setScheda("servizi")}>Servizi</button>
                <button type="button" role="tab" className={s.scheda} aria-selected={schedaAttiva === "cosmetici"} onClick={() => setScheda("cosmetici")}>Linee cosmetiche</button>
              </div>
            ) : (
              <div className="occhiello">{schedaAttiva === "cosmetici" ? "Linee cosmetiche" : "Servizi"}</div>
            )}

            {schedaAttiva === "servizi" && (haServizi ? (
              <div className={s.categorie}>
                {categorie.map((cat) => {
                  const lista = farmacia.servizi.filter((x) => cat.servizi.includes(normalizza(x.nome)));
                  if (lista.length === 0) return null;
                  return (
                    <div key={cat.titolo} className={`cat-${coloreCategoria[cat.titolo] || "altri"}`}>
                      <div className={s.catTesta}>
                        <span className={s.catIcona}><IcoCategoria titolo={cat.titolo} /></span>
                        <h2 className={s.catNome}>{cat.titolo}</h2>
                      </div>
                      {lista.map((x) => (
                        <button
                          key={x.nome}
                          type="button"
                          className={s.servizio}
                          onClick={(e) => { ultimoServizio.current = e.currentTarget; setModal(x.nome); trackEvent("click_servizio", { farmacia: farmacia.nome, servizio: x.nome }); }}
                        >
                          <span className={s.servizioNome}>
                            {x.nome}
                            {suPrenotazione.includes(normalizza(x.nome)) && <span className="su-prenotazione">Su prenotazione</span>}
                          </span>
                          <span className={s.freccia} aria-hidden="true">→</span>
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className={s.vuoto}>Contattaci per informazioni sui servizi disponibili in questa sede.</p>
            ))}

            {schedaAttiva === "cosmetici" && haCosmetici && (
              <>
                <div className={s.marchi}>
                  {farmacia.cosmetici.map((c) => (
                    <div key={c.brand} className={s.marchio}>
                      <Image src={c.logo} alt={c.brand} width={200} height={70} style={{ transform: `scale(${c.scale || 1})` }} />
                      <span>{c.brand}</span>
                    </div>
                  ))}
                </div>
                <p className={s.notaMarchi}>
                  Oltre ai marchi in evidenza, questa sede tratta molti altri prodotti cosmetici e dermatologici. Se non trovi ciò che cerchi, puoi richiederlo direttamente: provvederemo all&apos;ordine nel minor tempo possibile.
                </p>
              </>
            )}

            {dispensario && (
              <div className={s.riquadro}>
                <div>
                  <span>Gestiamo anche</span>
                  <strong>{dispensario.nome}</strong>
                  <span>{indirizzoBreve(dispensario)}{dispensario.orari?.[0] ? ` · ${dispensario.orari[0][0]} ${dispensario.orari[0][1]}` : ""}</span>
                </div>
                <a className="btn btn-secondario" href={"/" + dispensario.slug}>Vedi il dispensario →</a>
              </div>
            )}
          </section>

          {farmacia.email && (
            <section className={s.lavora}>
              <div className={`contenitore ${s.lavoraRiga}`}>
                <div>
                  <span className="occhiello">Lavora con noi</span>
                  <span className={s.lavoraTitolo}>Siamo sempre alla ricerca di nuove figure.</span>
                </div>
                <a
                  className="btn btn-primario"
                  href={"mailto:" + farmacia.email + "?subject=Candidatura%20-%20" + encodeURIComponent(farmacia.nome) + "&body=Gentile%20team%2C%0D%0A%0D%0AVi%20invio%20la%20mia%20candidatura%20spontanea.%0D%0A%0D%0AIn%20allegato%20trovate%20il%20mio%20CV.%0D%0A%0D%0ACordiali%20saluti"}
                  onClick={() => trackEvent("click_candidatura", { farmacia: farmacia.nome })}
                >
                  <IcoMail size={15} /> Invia il tuo CV
                </a>
              </div>
            </section>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}
