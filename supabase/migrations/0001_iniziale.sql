-- Manuale Claude: schema iniziale.
-- Regola base: il browser NON scrive mai. Le scritture (acquisti, contenuti, eventi Stripe)
-- passano solo dal server con la chiave di servizio, che salta la sicurezza a livello di riga.

-- ---------- Acquisti ----------
create table public.acquisti (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  stripe_sessione text not null unique,
  stripe_pagamento text,
  importo_cent integer not null check (importo_cent >= 0),
  valuta text not null default 'eur',
  stato text not null default 'pagato' check (stato in ('pagato','rimborsato','contestato')),
  paese text,
  partita_iva text,
  consenso_accesso_immediato_il timestamptz,   -- consenso alla perdita del diritto di recesso
  creato_il timestamptz not null default now(),
  aggiornato_il timestamptz not null default now()
);
create unique index acquisti_email_pagato on public.acquisti (lower(email)) where stato = 'pagato';

-- Eventi Stripe già elaborati: evita i doppioni
create table public.eventi_stripe (
  id text primary key,
  tipo text not null,
  ricevuto_il timestamptz not null default now()
);

-- Amministratori (Roberto): verificato lato server, mai solo nascondendo i pulsanti
create table public.amministratori (
  utente_id uuid primary key references auth.users(id) on delete cascade
);

-- ---------- Contenuti ----------
create table public.capitoli (
  slug text primary key,
  ordine integer not null,
  titolo text not null,
  corpo_md text not null default '',
  gratuito boolean not null default false,
  pubblicato boolean not null default false,   -- falso finché Roberto non ha confermato le parti [DA VERIFICARE]
  aggiornato_il timestamptz not null default now()
);

create table public.voci_manuale (
  id integer primary key,
  sezione text not null,
  gruppo text not null,
  nome text not null,
  descrizione text not null,
  argomenti text not null default '',
  alias text[] not null default '{}',
  tipo text not null,
  nota text not null default '',
  esempio text not null default '',
  parole_chiave text[] not null default '{}',
  fonte text not null,
  gratuita boolean not null default false,
  testo_ricerca tsvector generated always as (
    to_tsvector('italian', coalesce(nome,'') || ' ' || coalesce(descrizione,'') || ' ' || coalesce(gruppo,'') || ' ' || coalesce(argomenti,''))
  ) stored
);
create index voci_ricerca on public.voci_manuale using gin (testo_ricerca);

create table public.capitoli_letti (
  utente_id uuid not null references auth.users(id) on delete cascade,
  capitolo text not null references public.capitoli(slug) on delete cascade,
  letto_il timestamptz not null default now(),
  primary key (utente_id, capitolo)
);

-- ---------- Funzioni di accesso ----------
-- L'email del collegamento magico è verificata da Supabase: basta confrontarla con l'acquisto.
create or replace function public.ha_accesso()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.acquisti a
    where a.stato = 'pagato'
      and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

create or replace function public.e_amministratore()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from public.amministratori m where m.utente_id = auth.uid());
$$;
revoke all on function public.ha_accesso() from public;
revoke all on function public.e_amministratore() from public;
grant execute on function public.ha_accesso() to anon, authenticated;
grant execute on function public.e_amministratore() to authenticated;

-- ---------- Sicurezza a livello di riga (RLS) ----------
alter table public.acquisti        enable row level security;
alter table public.eventi_stripe   enable row level security;
alter table public.amministratori  enable row level security;
alter table public.capitoli        enable row level security;
alter table public.voci_manuale    enable row level security;
alter table public.capitoli_letti  enable row level security;

-- Acquisti: ognuno vede solo i propri; nessuna scrittura dal browser (nessuna policy di scrittura).
create policy acquisti_lettura_propri on public.acquisti
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
create policy acquisti_lettura_admin on public.acquisti
  for select to authenticated using (public.e_amministratore());

-- Eventi Stripe e amministratori: nessuna policy = nessun accesso dal browser.

-- Capitoli: gratuiti e pubblicati per tutti; il resto solo a chi ha pagato; le bozze solo all'amministratore.
create policy capitoli_lettura on public.capitoli
  for select to anon, authenticated
  using (pubblicato and (gratuito or public.ha_accesso()));
create policy capitoli_admin on public.capitoli
  for all to authenticated
  using (public.e_amministratore()) with check (public.e_amministratore());

-- Voci del manuale: parte gratuita per tutti, il resto solo a chi ha pagato.
create policy voci_lettura on public.voci_manuale
  for select to anon, authenticated
  using (gratuita or public.ha_accesso());
create policy voci_admin on public.voci_manuale
  for all to authenticated
  using (public.e_amministratore()) with check (public.e_amministratore());

-- Capitoli letti: solo i propri.
create policy letti_propri on public.capitoli_letti
  for all to authenticated
  using (utente_id = auth.uid()) with check (utente_id = auth.uid() and public.ha_accesso());

-- Permessi di tabella: tolti tutti, poi concessi solo quelli minimi.
revoke all on all tables in schema public from anon, authenticated;
grant select on public.capitoli, public.voci_manuale to anon, authenticated;
grant select on public.acquisti to authenticated;
grant select, insert, update, delete on public.capitoli_letti to authenticated;
grant insert, update, delete on public.capitoli, public.voci_manuale to authenticated; -- filtrate dalle policy admin
