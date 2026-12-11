"use client";
import { useState } from "react";

export default function CopiaBottone({ testo, etichetta }: { testo: string; etichetta?: string }) {
  const [fatto, setFatto] = useState(false);
  async function copia() {
    try {
      await navigator.clipboard.writeText(testo);
      setFatto(true);
      setTimeout(() => setFatto(false), 1500);
    } catch {
      /* il browser può rifiutare la copia: nessun messaggio d'errore, il testo resta selezionabile */
    }
  }
  return (
    <button type="button" className="copia" onClick={copia} title="Tocca per copiare">
      {fatto ? "Copiato! ✓" : etichetta ?? "📋 Copia"}
    </button>
  );
}
