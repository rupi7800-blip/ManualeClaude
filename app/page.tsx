const capitoli = [
  { n: 1, t: "Il tasto «/»", d: "Il menu che mostra cosa sa fare Claude.", gratis: true },
  { n: 2, t: "Skill e documenti", d: "Word, Excel, PowerPoint e PDF: preventivi, presenze, presentazioni.", gratis: true },
  { n: 3, t: "I plugin per mestiere", d: "Pacchetti pronti per piccole imprese, marketing, vendite.", gratis: false },
  { n: 4, t: "I connettori", d: "Collegare posta, calendario e archivi.", gratis: false },
  { n: 5, t: "Le tue scorciatoie", d: "Creare un comando personale.", gratis: false },
  { n: 6, t: "Ricette per mestiere", d: "Richieste pronte per artigiani, istruttori, negozi, consulenti.", gratis: false },
  { n: 7, t: "Cosa non fare", d: "Limiti, riservatezza, verifiche.", gratis: false },
];

const domande = [
  ["Serve saper programmare?", "No. La guida è scritta per chi non programma e spiega cosa digitare e dove cliccare."],
  ["La guida è ufficiale?", "No. È una guida indipendente, non affiliata ad Anthropic né da essa approvata."],
  ["I comandi cambiano?", "Sì, spesso. Ogni scheda riporta la data dell'ultimo controllo, e c'è una pagina «Novità»."],
  ["Quanto costa e come si paga?", "Prezzo e condizioni saranno indicati prima del lancio. Il pagamento avverrà online con carta tramite Stripe."],
  ["Dà consulenza fiscale, legale o medica?", "No. Prepara e spiega; per fisco, contratti e salute decide il professionista."],
];

export default function Home() {
  return (
    <>
      <p className="etichetta">Guida pratica in italiano</p>
      <h1>Claude al lavoro: la guida per artigiani, piccole imprese e professionisti</h1>
      <p className="sottotitolo">
        Cosa digitare e dove cliccare, con esempi del lavoro di tutti i giorni: preventivi, solleciti,
        post, schede di allenamento.
      </p>
      <p>
        <a className="pulsante" href="#anteprima">Leggi l’anteprima gratuita</a>{" "}
        <span className="pulsante secondario" aria-disabled="true">Acquisto: in arrivo</span>
      </p>

      <h2 id="anteprima">Cosa c’è dentro</h2>
      <ul className="schede">
        {capitoli.map((c) => (
          <li className="scheda" key={c.n}>
            <span className="etichetta">{c.gratis ? "Anteprima gratuita" : "Guida completa"}</span>
            <h3>{c.n}. {c.t}</h3>
            <p>{c.d}</p>
          </li>
        ))}
      </ul>

      <div className="avviso">
        <strong>Testo segnaposto.</strong> Questa pagina è la Fase 1: i contenuti, il prezzo e
        l’acquisto verranno aggiunti nelle fasi successive.
      </div>

      <h2 id="domande">Domande frequenti</h2>
      {domande.map(([q, r]) => (
        <details key={q}><summary>{q}</summary><p>{r}</p></details>
      ))}
    </>
  );
}
