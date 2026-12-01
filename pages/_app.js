import { Analytics } from "@vercel/analytics/react";
import Head from "next/head";
import { useRouter } from "next/router";
import { Lexend, Instrument_Sans } from "next/font/google";
import { SITE_URL } from "../lib/site";
import "../styles/tema.css";

// Lexend resta finché tutte le pagine non sono passate al nuovo stile.
const lexend = Lexend({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-lexend",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-instrument",
});

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const path = router.asPath.split(/[?#]/)[0];
  const hasCanonical = router.pathname !== "/404" && router.pathname !== "/_error";

  return (
    <div className={`${lexend.variable} ${instrument.variable}`} style={{ fontFamily: "var(--font-lexend), sans-serif" }}>
      {hasCanonical && (
        <Head>
          <link rel="canonical" href={SITE_URL + (path === "/" ? "/" : path.replace(/\/$/, ""))} />
        </Head>
      )}
      <Component {...pageProps} />
      <Analytics />
    </div>
  );
}
