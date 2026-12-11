"use client";
import { useEffect, useState } from "react";
import CopiaBottone from "@/componenti/CopiaBottone";

type V = { id: number; n: string; a: string; d: string; no: string; es: string; t: string; f: string; al: string[] };
type R = { voci: V[]; totale: number; bloccate: number };

export default function Ricerca() {
  const [q, setQ] = useState("");
  const [r, setR] = useState<R | null>(null);
  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const res = await fetch("/api/cerca?q=" + encodeURIComponent(q));
        setR(await res.json());
      } catch { setR(null); }
    }, 200);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <>
      <label className="vis" htmlFor="q">Cerca nel manuale</label>
      <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder="🔍 Scrivi cosa cerchi…" autoComplete="off" className="campo" />
      {r && (
        <p className="tenue" aria-live="polite">
          {r.totale ? `Ho trovato ${r.totale} ${r.totale === 1 ? "voce" : "voci"} 🎉` : "Non ho trovato niente 🙈 Prova con una parola più corta."}
          {r.bloccate > 0 && ` Nella guida completa ci sono altre ${r.bloccate} voci su questo argomento.`}
        </p>
      )}
      {r?.voci.map((v) => (
        <article className="scheda" key={v.id}>
          <div className="riga-voce">
            <code className="nome">{v.n}{v.a ? " " + v.a : ""}</code>
            <CopiaBottone testo={v.n} />
          </div>
          <p>{v.d}</p>
          {v.no && <p className="nota">💡 {v.no}</p>}
          {v.es && v.es !== v.n && <p className="nota">✏️ Esempio: {v.es}</p>}
          <p className="nota"><a href={v.f} target="_blank" rel="noopener noreferrer">🔗 Fonte</a></p>
        </article>
      ))}
    </>
  );
}
