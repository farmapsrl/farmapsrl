import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/site";
import farmacie from "../farmacie.json";
import { classeZona, zone } from "../lib/tema";
import s from "../styles/Deblistering.module.css";

const sediDeblistering = farmacie.filter((f) =>
  f.servizi && f.servizi.some((x) => x.nome === "Deblistering Farmaci")
);
const tutteLeFarmacie = sediDeblistering.length === farmacie.filter((f) => f.tipo === "farmacia").length;
const cittaBreve = (c) => c.replace(/\s*\((PV|MI|PC)\)/, "");

const categorie = [
  {
    id: "rsa",
    label: "RSA",
    foto: null,
    processo: [
      { n: "1", titolo: "Acquisizione farmaci e prescrizioni", testo: "Vengono acquisiti i farmaci e le prescrizioni della struttura, con eventuale aggiornamento delle terapie in corso per ogni ospite." },
      { n: "2", titolo: "Preparazione della fornitura", testo: "La fornitura viene preparata e suddivisa per paziente e per eventuale nucleo di appartenenza, garantendo ordine e chiarezza nella distribuzione." },
      { n: "3", titolo: "Verifica tramite Vision", testo: "Ogni bustina viene verificata tramite il sistema Vision, che controlla la correttezza del contenuto prima della consegna." },
      { n: "4", titolo: "Consegna alla struttura", testo: "La fornitura viene consegnata alla struttura, pronta per la somministrazione da parte del personale." },
    ],
    vantaggi: [
      { titolo: "Sicurezza per il personale", testo: "Il personale opera su dosi già preparate e verificate dal farmacista, riducendo la responsabilità diretta nella manipolazione dei farmaci." },
      { titolo: "Ottimizzazione dei tempi di lavoro", testo: "La preparazione è già pronta e suddivisa per ospite: il personale risparmia tempo prezioso da dedicare alla cura diretta degli assistiti." },
      { titolo: "Tracciabilità dei farmaci utilizzati", testo: "Su ogni bustina sono riportati il lotto e la scadenza di ciascun farmaco utilizzato, garantendo piena tracciabilità delle somministrazioni e facilitando i controlli interni." },
      { titolo: "Riduzione errori e sprechi", testo: "Il confezionamento monodose elimina le ambiguità sui dosaggi e riduce le dosi inutilizzate, contenendo i costi farmaceutici della struttura." },
      { titolo: "Valorizzazione dell'operatore sanitario", testo: "Liberando il personale dalla gestione delle confezioni, si valorizza il ruolo professionale dell'operatore e si migliora la qualità dell'assistenza." },
      { titolo: "Sicurezza legale", testo: "La documentazione completa delle somministrazioni tutela la struttura in caso di verifiche ispettive o contestazioni, riducendo l'esposizione a responsabilità legali." },
    ],
  },
  {
    id: "case",
    label: "Case di accoglienza",
    foto: null,
    processo: [
      { n: "1", titolo: "Interfaccia con i medici", testo: "Il farmacista si interfaccia con i medici della struttura per acquisire le prescrizioni necessarie alla preparazione di ogni terapia e per essere aggiornato su eventuali modifiche." },
      { n: "2", titolo: "Erogazione dei farmaci", testo: "I farmaci vengono erogati direttamente in farmacia, garantendo la disponibilità di tutto il necessario per la preparazione delle terapie." },
      { n: "3", titolo: "Allestimento della terapia", testo: "Le terapie vengono allestite e suddivise per paziente, confezionando ogni dose nella bustina con indicazione di giorno e orario di somministrazione." },
      { n: "4", titolo: "Verifica tramite Vision", testo: "Ogni bustina viene controllata tramite il sistema Vision, che verifica la correttezza del contenuto prima della consegna." },
      { n: "5", titolo: "Consegna alla struttura", testo: "La fornitura completa viene consegnata alla struttura, pronta per la somministrazione da parte del personale." },
    ],
    vantaggi: [
      { titolo: "Sicurezza per il personale", testo: "Il personale opera su dosi già preparate e verificate dal farmacista, riducendo la responsabilità diretta nella manipolazione dei farmaci." },
      { titolo: "Ottimizzazione dei tempi di lavoro", testo: "La preparazione è già pronta e suddivisa per assistito: il personale risparmia tempo prezioso da dedicare alla cura diretta delle persone accolte." },
      { titolo: "Tracciabilità dei farmaci utilizzati", testo: "Su ogni bustina sono riportati il lotto e la scadenza di ciascun farmaco utilizzato, garantendo piena tracciabilità delle somministrazioni e facilitando i controlli interni." },
      { titolo: "Riduzione errori e sprechi", testo: "Il confezionamento monodose elimina le ambiguità sui dosaggi e riduce le dosi inutilizzate, contenendo i costi farmaceutici della struttura." },
      { titolo: "Valorizzazione dell'operatore sanitario", testo: "Liberando il personale dalla gestione delle confezioni, si valorizza il ruolo professionale dell'operatore e si migliora la qualità dell'assistenza." },
      { titolo: "Sicurezza legale", testo: "La documentazione completa delle somministrazioni tutela la struttura in caso di verifiche ispettive o contestazioni, riducendo l'esposizione a responsabilità legali." },
      { titolo: "Garanzia per i familiari", testo: "I familiari dei pazienti hanno la certezza che ogni somministrazione sia stata preparata e verificata da un farmacista, aumentando la fiducia nella struttura." },
    ],
  },
  {
    id: "privati",
    label: "Pazienti privati",
    foto: null,
    processo: [
      { n: "1", titolo: "Colloquio con il paziente", testo: "Il farmacista si confronta con il paziente, i suoi familiari o i curanti per raccogliere informazioni sulla terapia in corso e le esigenze specifiche." },
      { n: "2", titolo: "Colloquio con il medico", testo: "Il farmacista si interfaccia con il medico curante per acquisire le prescrizioni aggiornate e coordinarsi su dosaggi e frequenze di somministrazione." },
      { n: "3", titolo: "Preparazione dei farmaci", testo: "I farmaci vengono acquisiti in farmacia sulla base delle prescrizioni, verificando la disponibilità di tutto il necessario per la terapia." },
      { n: "4", titolo: "Allestimento della terapia", testo: "Le dosi vengono allestite e confezionate in bustine monodose con indicazione di giorno e orario, personalizzate per il paziente." },
      { n: "5", titolo: "Controllo della terapia", testo: "Ogni bustina viene verificata prima della consegna, garantendo la correttezza del contenuto e la sicurezza della terapia." },
      { n: "6", titolo: "Ritiro o consegna", testo: "Il paziente o un suo delegato può ritirare la terapia in una delle nostre farmacie oppure optare per la consegna a domicilio nei casi previsti." },
    ],
    vantaggi: [
      { titolo: "Autonomia nella gestione", testo: "Le bustine sostituiscono le confezioni: il paziente sa esattamente cosa prendere e quando, senza margini di dubbio." },
      { titolo: "Aderenza alla terapia", testo: "Le bustine, con giorno e orario indicati, rendono più regolare l'assunzione e migliorano l'efficacia della cura." },
      { titolo: "Meno confusione", testo: "Niente più scatole aperte, foglietti illustrativi persi o dubbi su dosi già prese. Tutto è ordinato e leggibile." },
      { titolo: "Consulenza dedicata", testo: "Il farmacista segue il paziente nel tempo, aggiornando la terapia personalizzata a ogni variazione." },
      { titolo: "Risparmio di tempo", testo: "Il servizio si occupa di contattare il medico, acquisire i farmaci in farmacia e allestire la terapia: meno gestione per il paziente e per chi se ne prende cura." },
      { titolo: "Serenità per il paziente e la famiglia", testo: "Sapere che la terapia è preparata, verificata e pronta elimina l'ansia da gestione quotidiana, portando tranquillità al paziente e ai suoi familiari." },
    ],
  },
];

const spunta = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);

export default function Deblistering() {
  const [tabAttiva, setTabAttiva] = useState("rsa");
  const cat = categorie.find((c) => c.id === tabAttiva);

  return (
    <>
      <Head>
        <title>Deblistering | Gruppo FarmaP</title>
        <meta name="description" content="Il servizio di deblistering del Gruppo FarmaP prepara la tua terapia personalizzata in bustine monodose, con giorno e orario di assunzione, per non dimenticare mai una dose." />
        <meta property="og:image" content={SITE_URL + "/LogoFarmaP.png"} />
      </Head>
      <div className="sito">
        <Nav />
        <main>
          <section className={`contenitore ${s.hero}`}>
            <div className="occhiello">Servizio</div>
            <h1 className="titolo-pagina">Deblistering</h1>
            <div className={s.heroRiga}>
              <p className={s.heroTesto}>La tua terapia personalizzata, preparata in bustine monodose per semplificare la gestione quotidiana dei farmaci.</p>
              <div className={s.azioni}>
                <a className="btn btn-primario" href="#contatti">Richiedi informazioni</a>
                <a className="btn btn-secondario" href="#come-funziona">Come funziona</a>
              </div>
            </div>
          </section>

          <section className={s.blocco}>
            <div className={`contenitore ${s.bloccoRiga}`}>
              <div className={s.lato}><div className="occhiello">Il servizio</div></div>
              <div className={s.contenuto}>
                <p className={s.apertura}>Le singole dosi vengono estratte dalle confezioni originali e riposte in bustine monodose, con indicato giorno e orario di assunzione: una terapia personalizzata, pronta da prendere.</p>
                <p className={s.testo}>Riduce il rischio di errori nella somministrazione, alleggerisce il lavoro del personale di cura e garantisce continuità terapeutica anche nelle situazioni più complesse.</p>
              </div>
            </div>
          </section>

          <section className={s.blocco}>
            <div className={`contenitore ${s.bloccoRiga}`}>
              <div className={s.lato}><div className="occhiello">A chi si rivolge</div></div>
              <div className={s.contenuto}>
                <h2 className={s.h2}>Per chi gestisce ogni giorno terapie complesse.</h2>
                <div className={s.tre}>
                  <div><h3>RSA</h3><p>Residenze Sanitarie Assistenziali con ospiti in politerapia complessa.</p></div>
                  <div><h3>Case di accoglienza</h3><p>Strutture per anziani e disabili che necessitano di supporto nella gestione delle terapie.</p></div>
                  <div><h3>Pazienti privati</h3><p>Persone che assumono più farmaci a orari diversi e vogliono semplificare la routine quotidiana.</p></div>
                </div>
              </div>
            </div>
          </section>

          <section className={s.blocco} id="come-funziona">
            <div className={`contenitore ${s.bloccoRiga}`}>
              <div className={s.lato}><div className="occhiello">Come funziona</div></div>
              <div className={s.contenuto}>
                <h2 className={s.h2}>Il percorso, passo per passo.</h2>
                <div className={s.schede} role="tablist" aria-label="Destinatari">
                  {categorie.map((c) => (
                    <button key={c.id} type="button" role="tab" className={s.scheda} aria-selected={tabAttiva === c.id} onClick={() => setTabAttiva(c.id)}>
                      {c.label}
                    </button>
                  ))}
                </div>
                <div className={s.due}>
                  <div>
                    <h3 className={s.sottoTitolo}>Il processo</h3>
                    <ol className={s.passi}>
                      {cat.processo.map((p) => (
                        <li key={p.n}><div><h4>{p.titolo}</h4><p>{p.testo}</p></div></li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h3 className={s.sottoTitolo}>I vantaggi</h3>
                    <ul className={s.vantaggi}>
                      {cat.vantaggi.map((v) => (
                        <li key={v.titolo}>{spunta}<div><strong>{v.titolo}</strong><span>{v.testo}</span></div></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={s.blocco}>
            <div className={`contenitore ${s.bloccoRiga}`}>
              <div className={s.lato}><div className="occhiello">Dove si attiva</div></div>
              <div className={s.contenuto}>
                <h2 className={s.h2}>{tutteLeFarmacie ? "In tutte le nostre farmacie." : "Nelle nostre farmacie."}</h2>
                <div className={s.colonne}>
                  {zone.map((z) => {
                    const sedi = sediDeblistering.filter((f) => f.provincia === z);
                    if (sedi.length === 0) return null;
                    return (
                      <div key={z}>
                        <h3 className={s.zonaTesta}><span className={`segno-zona ${classeZona[z]}`} aria-hidden="true" />{z}</h3>
                        {sedi.map((f) => (
                          <Link key={f.slug} className={s.sede} href={"/" + f.slug}>
                            <span className={s.sedeNome}>{f.nome}</span>
                            <span className={s.sedeCitta}>{cittaBreve(f.citta)}</span>
                          </Link>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section className={s.contatti} id="contatti">
            <div className={`contenitore ${s.contattiRiga}`}>
              <div>
                <h2 className={s.h2}>Vuoi attivare il deblistering?</h2>
                <p className={s.contattiTesto}>Contattaci per ricevere informazioni personalizzate e scoprire come il servizio può adattarsi alla tua struttura o alle tue esigenze.</p>
              </div>
              <div className={s.azioni}>
                <a className="btn btn-primario" href="mailto:info@farmaciagiardino.it">Scrivici una mail</a>
                <a className="btn btn-secondario" href="tel:+390382468934">0382 468934</a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
