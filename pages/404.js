import Head from "next/head";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import p from "../styles/Pagine.module.css";

export default function NonTrovata() {
  return (
    <>
      <Head>
        <title>Pagina non trovata | Gruppo FarmaP</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="sito">
        <Nav />
        <main>
          <section className={`contenitore ${p.nonTrovata}`}>
            <div className={p.codice}>ERRORE 404</div>
            <h1 className="titolo-pagina">Pagina non trovata</h1>
            <p className={p.sotto}>L&apos;indirizzo potrebbe essere sbagliato o la pagina non esiste più. Da qui puoi trovare la farmacia o il servizio che cerchi.</p>
            <div className={p.azioni}>
              <Link className="btn btn-primario" href="/sedi">Trova una sede</Link>
              <Link className="btn btn-secondario" href="/servizi">I nostri servizi</Link>
              <Link className="btn btn-secondario" href="/">Torna alla home</Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
