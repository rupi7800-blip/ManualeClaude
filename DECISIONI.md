# Decisioni

## Decise da Roberto (10 dicembre 2026)
- Nome del sito: **Manuale Claude**. Repository: `rupi7800-blip/ManualeClaude` (oggi pubblico e vuoto).
- Pagamenti: **Stripe**.
- Prezzo e formula: da decidere alla fine.
- Dove pubblicare: **Netlify** per le prove (11 dicembre 2026). Prima di incassare, controllare le condizioni d'uso commerciale del piano.
- Repository privato dei contenuti: **sì**, creato `ManualeClaude-contenuti` (privato) con dati del manuale e bozza della guida.
- Parte gratuita del manuale «/»: da confermare. Proposta in uso: sezione chat (8 voci) + 2 voci di Chrome.

## Prese da Claude
- Struttura: Next.js 15 (App Router) + TypeScript, mobile-first, tema chiaro/scuro automatico, `lang="it"`.
- **Il repository è pubblico: qui va solo il codice.** I capitoli a pagamento stanno in un repository privato separato (o nel database), mai in questo.
- Segreti solo in variabili d'ambiente (`.env.example` elenca i nomi).
- `dati.json`, `index.html` e `utili.md` indicati nelle istruzioni non risultano né qui né negli upload: servono per la Fase 2.

## Prese da Claude (11 dicembre 2026)
- I contenuti arrivano al sito tramite database (Supabase), non come file in cartelle pubbliche né nel repository del codice.
- Netlify pubblica il ramo indicato dal repository pubblico; le chiavi (Supabase, Stripe) si inseriscono solo nelle variabili d'ambiente di Netlify.
- Database: tabelle `acquisti`, `eventi_stripe`, `amministratori`, `capitoli`, `voci_manuale`, `capitoli_letti` (vedi `supabase/migrations/0001_iniziale.sql`). Una sola riga «pagato» per email. L'accesso si controlla con l'email verificata del collegamento magico. Provato su un Postgres locale con ruoli che imitano Supabase: anonimo, loggato senza acquisto, rimborsato, pagante e amministratore vedono solo ciò che devono.
- Il progetto Supabase `sportclubrenese` è del corso di Roberto: non si usa per questo sito.
- Fase 2 (senza database, 11 dicembre 2026): pagine `/manuale` (ricerca) e `/guida`. Il controllo dell'accesso `src/lib/accesso.ts` risponde **sempre «no»** finché non c'è la Fase 3: il contenuto a pagamento non viene mai servito. Ai non paganti la ricerca mostra solo le voci gratuite e il *numero* di quelle riservate.
- Capitoli con parti `[DA VERIFICARE]`/`[DA PROVARE]` nascosti salvo `ANTEPRIMA_BOZZE=1` (solo sviluppo). Elenco «Da completare» e nota per Roberto mai pubblicati.
- Supabase: il limite di 2 progetti gratuiti blocca il progetto nuovo. Roberto non vuole pagare né mettere in pausa gli altri progetti: la Fase 3 (accessi, Stripe) aspetta un database. In sviluppo i contenuti si leggono da `CONTENUTI_DIR`; in produzione, senza database, il sito non ha contenuti.
