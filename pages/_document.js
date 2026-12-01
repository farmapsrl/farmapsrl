import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
return (
<Html lang="it">
<Head>
<meta name="color-scheme" content="light only" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#2F5A0E" />
<script async type="text/javascript" src="https://embeds.iubenda.com/widgets/5911346e-57ea-4b41-84fc-510ccd28ac64.js" />
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('consent', 'default', {
        'ad_storage': 'denied',
        'analytics_storage': 'denied',
        'wait_for_update': 500
      });
    `,
  }}
/>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-RLLN93DD1F" />
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-RLLN93DD1F');
    `,
  }}
/>
<style dangerouslySetInnerHTML={{__html: `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #fff; color: #111511; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
`}} />
</Head>
<body className="antialiased">
<Main />
<NextScript />
</body>
</Html>
  );
}