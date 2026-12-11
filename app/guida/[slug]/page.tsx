import { notFound } from "next/navigation";
import { Marked } from "marked";
import { leggiCapitoli, mostraBozze } from "@/lib/contenuti";
import { haAccesso } from "@/lib/accesso";

export const dynamic = "force-dynamic"; // mai pagine generate in anticipo: l'accesso si controlla a ogni richiesta

// Il testo è nostro, ma l'HTML grezzo viene comunque trasformato in testo semplice.
const md = new Marked({ gfm: true, walkTokens(t) { if (t.type === "html") { (t as { type: string }).type = "text"; } } });

export default async function Capitolo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = (await leggiCapitoli()).find((x) => x.slug === slug);
  if (!c) notFound();
  const permesso = c.gratuito || (await haAccesso());
  if (!permesso) notFound(); // nessun indizio sul contenuto riservato
  if (c.daVerificare && !mostraBozze()) notFound();
  const html = await md.parse(c.corpo);
  return (
    <article className="capitolo">
      <h1>{c.titolo}</h1>
      {c.daVerificare && <p className="avviso">⚠️ Bozza: contiene parti da verificare prima della pubblicazione.</p>}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
