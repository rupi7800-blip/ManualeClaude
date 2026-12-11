import Link from "next/link";
import { leggiCapitoli, mostraBozze } from "@/lib/contenuti";

export const dynamic = "force-dynamic";
export const metadata = { title: "La guida — Manuale Claude" };

export default async function Guida() {
  const capitoli = (await leggiCapitoli()).filter((c) => mostraBozze() || !c.daVerificare || !c.gratuito);
  return (
    <>
      <h1>La guida</h1>
      <p className="sottotitolo">Capitoli della guida. Quelli con il 🔒 sono nella guida completa.</p>
      <ul className="schede">
        {capitoli.map((c) => (
          <li className="scheda" key={c.slug}>
            {c.gratuito && (mostraBozze() || !c.daVerificare)
              ? <Link href={`/guida/${c.slug}`}><strong>{c.titolo}</strong></Link>
              : <strong>🔒 {c.titolo}</strong>}
            {c.gratuito && c.daVerificare && mostraBozze() && <p className="nota">⚠️ Bozza: contiene parti da verificare.</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
