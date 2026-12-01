import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import farmacie from "../../farmacie.json";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import { SITE_URL } from "../../lib/site";
import { classeZona } from "../../lib/tema";
import p from "../../styles/Pagine.module.css";
import f from "../../styles/Farmacia.module.css";

export async function getStaticPaths() {
  const paths = farmacie
    .filter((x) => x.cosmetici && x.cosmetici.length > 0)
    .map((x) => ({ params: { slug: x.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const farmacia = farmacie.find((x) => x.slug === params.slug);
  return { props: { farmacia } };
}

export default function CosmeticiPage({ farmacia }) {
  const brand = farmacia.cosmetici.map((c) => c.brand).slice(0, 4).join(", ");
  const titolo = `Linee cosmetiche - ${farmacia.nome}, ${farmacia.citta} | Gruppo FarmaP`;
  const descrizione = `Linee cosmetiche e dermatologiche disponibili presso ${farmacia.nome} a ${farmacia.citta}: ${brand} e molti altri brand.`;

  return (
    <>
      <Head>
        <title>{titolo}</title>
        <meta name="description" content={descrizione} />
        <meta property="og:image" content={SITE_URL + "/LogoFarmaP.png"} />
      </Head>
      <div className="sito">
        <Nav />
        <main>
          <section className={`contenitore ${p.testa}`}>
            <Link className={p.indietro} href={"/" + farmacia.slug}>← {farmacia.nome}</Link>
            <div className="occhiello">Linee cosmetiche</div>
            <h1 className={`titolo-pagina ${p.titolo}`}>
              <span className={`segno-zona grande ${classeZona[farmacia.provincia] || ""}`} aria-hidden="true" />
              {farmacia.nome}
            </h1>
          </section>
          <section className={`contenitore ${p.corpo}`}>
            <div className={f.marchi}>
              {farmacia.cosmetici.map((c) => (
                <div key={c.brand} className={f.marchio}>
                  <Image src={c.logo} alt={c.brand} width={200} height={70} style={{ transform: `scale(${c.scale || 1})` }} />
                  <span>{c.brand}</span>
                </div>
              ))}
            </div>
            <p className={f.notaMarchi}>
              Oltre ai marchi in evidenza, questa sede tratta un&apos;ampia selezione di prodotti cosmetici e dermatologici di altri brand. Se non trovi ciò che cerchi, puoi richiederlo direttamente in farmacia: provvederemo all&apos;ordine nel minor tempo possibile.
            </p>
            {farmacia.servizi && farmacia.servizi.length > 0 && (
              <div><Link className="btn btn-secondario" href={"/" + farmacia.slug}>Servizi e orari di {farmacia.nome} →</Link></div>
            )}
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
