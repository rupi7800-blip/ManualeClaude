import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manuale Claude — la guida pratica per il lavoro",
  description:
    "Guida non ufficiale in italiano su come usare Claude nel lavoro di artigiani, piccole imprese, professionisti e istruttori.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <a className="salta" href="#contenuto">Vai al contenuto</a>
        <header className="testata">
          <a className="marchio" href="/">Manuale Claude</a>
          <nav aria-label="Principale">
            <a href="/manuale">Manuale «/»</a>
            <a href="/guida">Guida</a>
            <a href="/#domande">Domande</a>
          </nav>
        </header>
        <main id="contenuto">{children}</main>
        <footer className="piede">
          <p>
            Guida non ufficiale, non affiliata ad Anthropic né da essa approvata.
            «Claude» e gli altri nomi di prodotto sono marchi dei rispettivi titolari.
          </p>
          <p>La guida non dà consulenza fiscale, legale o medica.</p>
        </footer>
      </body>
    </html>
  );
}
