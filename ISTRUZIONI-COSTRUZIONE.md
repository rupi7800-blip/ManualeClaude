# Istruzioni per Claude: costruire la piattaforma «Manuale Claude»

Versione del 10 dicembre 2026. Sostituisce e aggiorna `ISTRUZIONI-CODE.md` con lo stato reale del progetto.

## 0. Regole di lavoro (da seguire sempre)

1. Leggi `CLAUDE.md` e `.claude/` in questo repository (copiati da `rupi7800-blip/IstruzioniClaude`, che è solo di consultazione).
2. Ruoli: **Sonnet** = capoprogetto (pianifica, integra, parla con Roberto); **Haiku** = sotto-agenti per lavori semplici e ripetitivi (importare dati, convertire file, controllare collegamenti, test di base, ricerche nel codice); **Opus** = revisore finale (sicurezza, fatti, aspetti legali, coerenza), usato solo a fine fase e per la firma dei diff.
3. Rispondi e scrivi sempre in italiano (interfaccia, testi, commenti, commit). Parole italiane al posto dei prestiti, tranne nomi di prodotti e comandi.
4. Tieni aggiornata la lista dei compiti. Messaggi a Roberto brevi e in italiano semplice: cosa è fatto, come provarlo, cosa serve da lui.
5. `OncoPlatform` e `IstruzioniClaude` sono solo di consultazione: non scrivervi mai. Lavora su questo repository, sul ramo `ccr-40e7b7cb-i7tqk7`. Niente pull request senza richiesta esplicita.
6. Non inventare nomi di comandi, piani o funzioni di Anthropic: valgono solo quelli presenti nei dati di base (vedi punto 2). Dove manca una fonte scrivi «fonte non reperita».

## 1. Obiettivo

Sito per **vendere e consultare** una guida pratica in italiano su come usare Claude (menu «/», skill, plugin, connettori) nel lavoro di artigiani, piccole imprese, professionisti e istruttori della zona del Lago Maggiore (Varese). Titolare: Roberto, che vuole un'entrata ricorrente con poca gestione. **Non promettere guadagni** nei testi. Pubblico: persone che non programmano, spesso da telefono.

Nome del sito: **Manuale Claude**. Pagamenti: **Stripe**. Prezzo, dominio e hosting: da decidere (non bloccare il lavoro; usa segnaposto).

## 2. Stato attuale

- Fase 1 fatta: Next.js 15 (App Router) + TypeScript, tema chiaro/scuro, pagina di presentazione con testi segnaposto, regole copiate, `DECISIONI.md`, `.env.example`. Compila; nessuno scorrimento orizzontale a 390 px.
- **Repository pubblico**: qui va solo il codice. I capitoli a pagamento non vanno mai committati qui (la cartella `contenuti-privati/` è in `.gitignore` come rete di sicurezza, non come soluzione).
- **Dati di base disponibili**:
  - `BOZZA-GUIDA.md`: bozza dei 7 capitoli + appendici. Le parti **[DA VERIFICARE]** e la «Nota per Roberto» **non si pubblicano** finché Roberto non le conferma; il pannello deve segnalarle.
  - Manuale «/» in forma di esportazione `.md`: contiene **solo l'ossatura** (gruppi con numero di voci) e 21 voci complete (19 skill pubbliche di Anthropic, 2 voci di Chrome). **Le 502 voci complete non ci sono.**
- **Dati mancanti, da chiedere a Roberto**: `dati.json` (campi: `s` sezione, `g` gruppo, `n` nome, `d` descrizione, `a` argomenti, `t` tipo, `no` nota, `es` esempio, `k` parole chiave, `f` fonte), eventualmente `index.html` del manuale e `utili.md` (73 voci per non programmatori). Finché mancano, costruisci la sezione «Cerca un comando» con il formato dati definito e le 21 voci disponibili come esempio, e dichiaralo.

## 3. Cosa costruire (primo rilascio)

1. **Presentazione pubblica**: anteprima gratuita (introduzione + capitoli 1 e 2), prezzo (segnaposto), domande frequenti, avvertenza «guida non ufficiale».
2. **Acquisto** con Stripe Checkout (carta; PayPal se disponibile) e accesso immediato.
3. **Area riservata**: guida completa, capitoli navigabili, barra «Cerca» su tutto il testo (insensibile ad accenti e maiuscole) e pulsanti di ricerca rapida per bisogno («Fatture e solleciti», «Contratti», «Social», …).
4. **Manuale dei comandi «/»** con ricerca: parte pubblica e gratuita (proposta: la sezione chat; decisione di Roberto), resto riservato.
5. **Schede copiabili**: ogni richiesta d'esempio ha il pulsante «Copia».
6. **Accesso** con email, collegamento magico, senza password. Una persona = un acquisto = un account.
7. **Pannello per Roberto**: elenco acquisti, esportazione (CSV), modifica dei capitoli in Markdown, pubblicazione.
8. **Aggiornamenti**: pagina «Novità» e data di ultimo controllo su ogni scheda.

Fuori dal primo rilascio: abbonamenti, video, app mobile, account aziendali con più utenti.

## 4. Scelte tecniche

- Interfaccia veloce, prima per il telefono, accessibile (contrasto, tastiera, `lang="it"`).
- Testi della guida in Markdown in un **repository privato** separato (o nel database); mai in questo repository né in file statici pubblici.
- **Supabase**: autenticazione con collegamento via email; tabelle `acquisti`, `utenti`, `capitoli_letti`. **RLS attiva su ogni tabella** con regole esplicite: ognuno legge solo le proprie righe; `acquisti` si scrive solo dal server con la chiave di servizio, mai dal browser. Controlla gli avvisi di sicurezza (`get_advisors`) prima di ogni rilascio.
- **Pannello di Roberto**: ruolo amministratore verificato lato server, non solo pulsanti nascosti.
- **Stripe**: Checkout + webhook con firma verificata sul **corpo grezzo**. L'accesso si sblocca **solo** dal webhook, mai dal ritorno del browser. Registra l'ID evento e ignora i doppioni; controlla prodotto, importo e stato del pagamento; togli l'accesso su rimborso o contestazione. Prima chiavi di prova.
- **Contenuto a pagamento**: mai in pagine pubbliche, generate in anticipo, file statici o codice inviato al browser prima dell'acquisto; servilo solo dopo il controllo dell'accesso lato server, a ogni richiesta.
- **Ricerca**: normalizzazione degli accenti e radici italiane semplici (MiniSearch o ricerca testuale di Postgres). Niente indice statico pubblico (es. Pagefind) sui capitoli riservati: ricerca lato server, o indice servito solo a chi ha accesso.
- **Segreti**: solo variabili d'ambiente, mai nel repository né nel browser. Chiedi le chiavi a Roberto solo quando servono.
- Limita i tentativi di invio del collegamento via email.
- Pubblicazione: proponi due opzioni gratuite o economiche (Vercel e Netlify, piani gratuiti; Cloudflare Pages come alternativa) e fai scegliere a Roberto.

## 5. Aspetti legali e fiscali (promemoria, non consulenza)

Non presentare nulla come «a norma». Roberto deve far verificare tutto dal commercialista e, per i testi legali, da un legale.

- **Privacy e cookie (GDPR)**: raccogli solo l'email; i pagamenti restano a Stripe. Elenca i fornitori (Supabase, Stripe, hosting) e dove sono i server. Cancellazione dell'account su richiesta. Con soli cookie tecnici il banner potrebbe non servire: da verificare.
- **Contenuto digitale e recesso**: prima del pagamento una casella **non preselezionata** con cui l'acquirente chiede l'accesso immediato e dichiara di perdere il diritto di recesso; registra consenso, data e ora, e invia email di conferma con le condizioni di vendita. Le condizioni indicano chi vende (nome, partita IVA, recapiti).
- **Fattura, ricevuta, IVA**: esportazione degli acquisti per il commercialista; raccogli Paese dell'acquirente ed eventuale partita IVA, senza calcoli fiscali inventati (regime, fattura elettronica, IVA UE/OSS li decide il commercialista).
- **Marchio**: guida non ufficiale, non affiliata ad Anthropic né da essa approvata; «Claude» e gli altri nomi sono marchi dei titolari; niente loghi di Anthropic. Il nome «Manuale Claude» e l'eventuale dominio possono creare problemi di marchio: segnalalo a Roberto prima di comprare il dominio.
- La guida non dà consulenza fiscale, legale o medica; le schede su fisco e contratti sono supporto da far controllare a un professionista.

## 6. Fasi

| Fase | Contenuto | Chi |
|---|---|---|
| 1 | Fondamenta (**fatta**) | Sonnet |
| 2 | Capitoli Markdown, indice, ricerca «Cerca» e per bisogno, pulsanti «Copia», manuale «/» da `dati.json` | Sonnet pianifica; Haiku converte file e controlla i collegamenti |
| 3 | Accessi (Supabase), pagamenti (Stripe), webhook, area riservata, contenuti solo agli acquirenti | Sonnet; **Opus rivede la sicurezza** |
| 4 | Pannello di Roberto, pagine legali, accessibilità, velocità, prova su telefono | Sonnet + Haiku |
| 5 | Revisione finale: sicurezza, accesso ai contenuti, testi legali, ortografia, fatti (ogni comando confrontato con `dati.json`); elenco problemi, correzioni, consegna | Opus |

Dopo ogni fase: cosa funziona, come provarlo, cosa manca.

## 7. Prove da superare prima della consegna

- Un visitatore non pagante non vede i capitoli a pagamento, né nel codice della pagina né nelle risposte del server.
- Pagamento di prova: sblocca l'accesso. Pagamento fallito o annullato: no. Rimborso: toglie l'accesso. Stesso evento ricevuto due volte: un solo acquisto.
- Un utente collegato non legge gli acquisti altrui né scrive in `acquisti` dal browser; un utente normale non apre il pannello.
- La ricerca, da non pagante, non restituisce testo dei capitoli riservati.
- La ricerca trova «fattura», «contratto», «social», «annullare», «/compact», senza errori con gli accenti.
- Nessun errore nella console, nessuno scorrimento orizzontale a 390 px.
- Tutti i collegamenti alle fonti rispondono.

## 8. Decisioni ancora aperte (chiedile a Roberto in un unico messaggio, quando servono)

1. Prezzo e formula (acquisto singolo; eventuale versione per aziende): alla fine.
2. Dominio e hosting.
3. Dati per la fatturazione e conferma di Stripe come fornitore.
4. Quanta parte del manuale «/» resta gratuita.
5. Permesso di creare il repository privato per i capitoli a pagamento (es. `ManualeClaude-contenuti`).
6. Invio di `dati.json` (e, se esistono, `index.html` e `utili.md`).

Per tutto il resto decidi tu e scrivi la scelta in `DECISIONI.md`.
