// Controllo dell'accesso ai contenuti a pagamento.
// FASE 3: qui andrà la verifica lato server (sessione Supabase + acquisto «pagato»).
// Finché non c'è, la risposta è SEMPRE «no»: il contenuto a pagamento non viene mai servito.
export async function haAccesso(): Promise<boolean> {
  return false;
}
