// Importa i contenuti del repository PRIVATO nel database. Si lancia sul tuo computer o nella sessione,
// mai sul sito. Serve la chiave di servizio (variabile d'ambiente), che non va mai scritta nel codice.
//
// Uso:
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/importa-contenuti.mjs <cartella-contenuti>
// Gratuite: le voci di sezione «chat» e «chrome» (proposta, da confermare in DECISIONI.md).
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const cartella = process.argv[2];
const url = process.env.SUPABASE_URL;
const chiave = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!cartella || !url || !chiave) {
  console.error('Uso: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/importa-contenuti.mjs <cartella-contenuti>');
  process.exit(1);
}
const GRATIS = new Set(['chat', 'chrome']);

const dati = JSON.parse(await readFile(join(cartella, 'dati', 'dati.json'), 'utf8'));
const voci = dati.map((e, i) => ({
  id: i + 1, sezione: e.s, gruppo: e.g, nome: e.n, descrizione: e.d, argomenti: e.a ?? '',
  alias: e.al ?? [], tipo: e.t, nota: e.no ?? '', esempio: e.es ?? '', parole_chiave: e.k ?? [],
  fonte: e.f, gratuita: GRATIS.has(e.s),
}));

const intestazioni = {
  apikey: chiave, Authorization: `Bearer ${chiave}`,
  'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal',
};
for (let i = 0; i < voci.length; i += 100) {
  const r = await fetch(`${url}/rest/v1/voci_manuale`, { method: 'POST', headers: intestazioni, body: JSON.stringify(voci.slice(i, i + 100)) });
  if (!r.ok) { console.error('Errore', r.status, await r.text()); process.exit(1); }
}
console.log(`Importate ${voci.length} voci (${voci.filter(v => v.gratuita).length} gratuite).`);
