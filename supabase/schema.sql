-- Base de la boutique G2L Services (tableau de bord de Dame Gahuidi)
-- Aucune clé secrète ici. Accès réglés par rôle (RLS).

-- 1. Équipe : qui a accès au tableau de bord
create table public.equipe (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  nom text not null default '',
  role text not null default 'assistant' check (role in ('admin','assistant')),
  cree_le timestamptz not null default now()
);
alter table public.equipe enable row level security;

create or replace function public.est_equipe() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists(select 1 from public.equipe where user_id = (select auth.uid())) $$;
create or replace function public.est_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists(select 1 from public.equipe where user_id = (select auth.uid()) and role = 'admin') $$;
revoke execute on function public.est_equipe(), public.est_admin() from anon, public;
grant execute on function public.est_equipe(), public.est_admin() to authenticated;

create policy "equipe voit l'equipe" on public.equipe for select to authenticated using ((select public.est_equipe()));
create policy "admin modifie role et nom" on public.equipe for update to authenticated using ((select public.est_admin())) with check ((select public.est_admin()));
-- ajout et retrait de comptes : uniquement par la fonction serveur "equipe" (clé secrète côté serveur)

-- 2. Produits
create table public.produits (
  id text primary key check (id ~ '^[a-z0-9-]{1,60}$'),
  categorie text not null default 'marinades',
  nom text not null,
  type text not null default '',
  prix integer not null default 0 check (prix >= 0),
  prix_promo integer check (prix_promo is null or prix_promo >= 0),
  promo_fin date,
  photo text not null default '',
  suggestion text not null default '',
  idees text not null default '',
  description text not null default '',
  details text not null default '',
  badge text not null default '',
  extra jsonb not null default '{}'::jsonb,
  actif boolean not null default true,
  ordre integer not null default 0,
  modifie_le timestamptz not null default now()
);
alter table public.produits enable row level security;
create policy "visiteurs voient les produits en vente" on public.produits for select to anon using (actif);
create policy "connectes voient les produits" on public.produits for select to authenticated using (actif or (select public.est_equipe()));
create policy "equipe ajoute des produits" on public.produits for insert to authenticated with check ((select public.est_equipe()));
create policy "equipe modifie des produits" on public.produits for update to authenticated using ((select public.est_equipe())) with check ((select public.est_equipe()));
create policy "equipe retire des produits" on public.produits for delete to authenticated using ((select public.est_equipe()));

-- 3. Commandes (enregistrées par la boutique au moment de l'envoi WhatsApp)
create table public.commandes (
  id bigint generated always as identity primary key,
  code text not null unique check (code ~ '^G2L-[A-Z0-9]{4,10}$'),
  cree_le timestamptz not null default now(),
  client_nom text not null check (length(client_nom) between 1 and 120),
  client_tel text not null default '' check (length(client_tel) <= 40),
  adresse text not null default '' check (length(adresse) <= 400),
  paiement text not null default '' check (length(paiement) <= 40),
  lignes jsonb not null default '[]'::jsonb check (jsonb_typeof(lignes) = 'array' and pg_column_size(lignes) < 20000),
  sous_total integer not null default 0,
  remise integer not null default 0,
  livraison integer not null default 0,
  total integer not null default 0,
  parrain text not null default '' check (length(parrain) <= 40),
  statut text not null default 'en_attente' check (statut in ('en_attente','prise_en_charge','en_livraison','livree','annulee')),
  note text not null default '',
  modifie_le timestamptz not null default now()
);
alter table public.commandes enable row level security;
create policy "la boutique enregistre une commande" on public.commandes for insert to anon, authenticated
  with check (statut = 'en_attente' and note = '');
create policy "equipe voit les commandes" on public.commandes for select to authenticated using ((select public.est_equipe()));
create policy "equipe change le statut" on public.commandes for update to authenticated using ((select public.est_equipe())) with check ((select public.est_equipe()));
create policy "admin supprime une commande" on public.commandes for delete to authenticated using ((select public.est_admin()));

-- 4. Visites (une ligne par page vue, sans donnée personnelle)
create table public.visites (
  id bigint generated always as identity primary key,
  cree_le timestamptz not null default now(),
  visiteur text not null check (length(visiteur) between 6 and 40),
  page text not null default '' check (length(page) <= 120),
  source text not null default '' check (length(source) <= 120),
  mobile boolean not null default false
);
alter table public.visites enable row level security;
create policy "la boutique compte une visite" on public.visites for insert to anon, authenticated with check (true);
create policy "equipe voit les visites" on public.visites for select to authenticated using ((select public.est_equipe()));
create index visites_date on public.visites (cree_le);
create index commandes_date on public.commandes (cree_le);

-- Mise à jour automatique de modifie_le
create or replace function public.touche() returns trigger language plpgsql set search_path = '' as
$$ begin new.modifie_le = now(); return new; end $$;
create trigger produits_touche before update on public.produits for each row execute function public.touche();
create trigger commandes_touche before update on public.commandes for each row execute function public.touche();

-- Droits de base
revoke all on public.equipe, public.produits, public.commandes, public.visites from anon;
grant select on public.produits to anon;
grant insert (code, client_nom, client_tel, adresse, paiement, lignes, sous_total, remise, livraison, total, parrain) on public.commandes to anon;
grant insert (visiteur, page, source, mobile) on public.visites to anon;
grant select, update (nom, role) on public.equipe to authenticated;
grant select, insert, update, delete on public.produits to authenticated;
grant select, update (statut, note), delete on public.commandes to authenticated;
grant insert (code, client_nom, client_tel, adresse, paiement, lignes, sous_total, remise, livraison, total, parrain) on public.commandes to authenticated;
grant select on public.visites to authenticated;
grant insert (visiteur, page, source, mobile) on public.visites to authenticated;
grant usage on schema public to anon, authenticated;

-- 5. Photos des produits
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('produits', 'produits', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy "equipe envoie des photos" on storage.objects for insert to authenticated with check (bucket_id = 'produits' and (select public.est_equipe()));
create policy "equipe remplace des photos" on storage.objects for update to authenticated using (bucket_id = 'produits' and (select public.est_equipe()));
create policy "equipe supprime des photos" on storage.objects for delete to authenticated using (bucket_id = 'produits' and (select public.est_equipe()));
