import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

const voci = [
  { href: "/sedi", label: "Sedi" },
  { href: "/servizi", label: "Servizi" },
  { href: "/deblistering", label: "Deblistering" },
  { href: "/", label: "Chi siamo" },
];

export default function Nav() {
  const router = useRouter();
  // Le pagine delle singole sedi e dei cosmetici appartengono alla sezione "Sedi".
  const sezione = router.pathname === "/[slug]" || router.pathname.startsWith("/cosmetici") ? "/sedi" : router.pathname;

  return (
    <header className="testata">
      <div className="contenitore testata-riga">
        <Link href="/" className="testata-logo">
          <Image src="/LogoFarmaP.png" alt="" width={40} height={40} priority />
          <span>FarmaP</span>
        </Link>
        <nav className="testata-menu" aria-label="Menu principale">
          {voci.map((v) => (
            <a key={v.href} href={v.href} aria-current={sezione === v.href ? "page" : undefined}>
              {v.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
