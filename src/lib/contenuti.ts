// Lettura dei contenuti. In sviluppo arrivano da una cartella locale (CONTENUTI_DIR) che contiene
// una copia del repository PRIVATO. In produzione arriveranno dal database (Fase 3).
// Nessun contenuto è mai nella cartella pubblica né nel repository del codice.
import { readFile } from "node:fs/promises";
import path from "node:path";

export type Voce = {
  id: number; s: string; g: string; n: string; d: string; a: string; al: string[];
  t: string; no: string; es: string; k: string[]; f: string; gratuita: boolean;
};
export type Capitolo = {
  slug: string; ordine: number; titolo: string; corpo: string;
  gratuito: boolean; daVerificare: boolean;
};

const SEZIONI_GRATUITE = new Set(["chat", "chrome"]); // proposta, da confermare (DECISIONI.md)
const CAPITOLI_GRATUITI = new Set(["introduzione", "capitolo-1", "capitolo-2"]);

const cartella = () => process.env.CONTENUTI_DIR || "";

let cacheVoci: Voce[] | null = null;
export async function leggiVoci(): Promise<Voce[]> {
  if (cacheVoci) return cacheVoci;
  const dir = cartella();
  if (!dir) return [];
  const grezzo = JSON.parse(await readFile(path.join(dir, "dati", "dati.json"), "utf8")) as Omit<Voce, "gratuita">[];
  cacheVoci = grezzo.map((v, i) => ({ ...v, id: i + 1, gratuita: SEZIONI_GRATUITE.has(v.s) }));
  return cacheVoci;
}

let cacheCapitoli: Capitolo[] | null = null;
export async function leggiCapitoli(): Promise<Capitolo[]> {
  if (cacheCapitoli) return cacheCapitoli;
  const dir = cartella();
  if (!dir) return [];
  let testo = await readFile(path.join(dir, "guida", "BOZZA-GUIDA.md"), "utf8");
  const coda = testo.indexOf("### Da completare");
  if (coda >= 0) testo = testo.slice(0, coda); // elenco interno per Roberto: mai pubblicato
  const pezzi = testo.split(/^## /m).slice(1); // quello che sta prima del primo «##» (nota per Roberto) si scarta
  cacheCapitoli = pezzi.map((p, i) => {
    const [riga, ...resto] = p.split("\n");
    const corpo = resto.join("\n").replace(/^\s*---\s*$/gm, "").trim();
    let slug = "sezione-" + i, titolo = riga.trim();
    let m;
    if ((m = riga.match(/^Capitolo (\d+)\.\s*(.*)$/))) { slug = "capitolo-" + m[1]; titolo = m[2]; }
    else if ((m = riga.match(/^Appendice ([A-Z])\.\s*(.*)$/))) { slug = "appendice-" + m[1].toLowerCase(); titolo = m[2]; }
    else if (/^Introduzione/.test(riga)) { slug = "introduzione"; titolo = "A chi serve questa guida"; }
    return {
      slug, ordine: i, titolo, corpo,
      gratuito: CAPITOLI_GRATUITI.has(slug),
      daVerificare: /\[DA (VERIFICARE|PROVARE)/.test(corpo),
    };
  });
  return cacheCapitoli;
}

// Le parti ancora da verificare non si pubblicano, salvo anteprima esplicita (solo per Roberto, in sviluppo).
export const mostraBozze = () => process.env.ANTEPRIMA_BOZZE === "1";
