import MiniSearch from "minisearch";
import { leggiVoci, type Voce } from "./contenuti";

// Insensibile ad accenti e maiuscole, con troncamento semplice delle desinenze italiane.
export const normalizza = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const radice = (t: string) => {
  const n = normalizza(t);
  return n.length > 5 ? n.replace(/(are|ere|ire)$/, "").replace(/[aeiou]+$/, "") : n;
};

let indice: MiniSearch<Voce> | null = null;
async function prendiIndice() {
  if (indice) return indice;
  const voci = await leggiVoci();
  const m = new MiniSearch<Voce>({
    fields: ["n", "al", "d", "g", "k", "a", "t"],
    storeFields: [],
    extractField: (v, campo) => {
      const x = (v as unknown as Record<string, unknown>)[campo];
      if (campo === "id") return x as string; // l'identificativo resta un numero
      return Array.isArray(x) ? x.join(" ") : String(x ?? "");
    },
    tokenize: (t) => t.split(/[\s,.;:()«»"'!?]+/).filter(Boolean),
    processTerm: (t) => radice(t),
    searchOptions: { prefix: true, fuzzy: 0.15, combineWith: "AND", boost: { n: 4, al: 3, k: 2 } },
  });
  m.addAll(voci);
  indice = m;
  return m;
}

// Ritorna le voci visibili e QUANTE altre ci sono nella parte riservata (solo il numero, mai il testo).
export async function cerca(q: string, sezione: string, accesso: boolean) {
  const voci = await leggiVoci();
  const per = new Map(voci.map((v) => [v.id, v]));
  const trovate = q.trim()
    ? (await prendiIndice()).search(q.trim().replace(/^\//, "")).map((r) => per.get(r.id as number)!)
    : voci;
  const filtrate = sezione ? trovate.filter((v) => v.s === sezione) : trovate;
  const visibili = filtrate.filter((v) => accesso || v.gratuita);
  return { voci: visibili.slice(0, 80), totale: visibili.length, bloccate: filtrate.length - visibili.length };
}
