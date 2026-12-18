-- 18/12 : nouveaux statuts de commande (Prise en charge, En cours de livraison)
alter table public.commandes drop constraint if exists commandes_statut_check;
update public.commandes set statut = 'prise_en_charge' where statut = 'confirmee';
alter table public.commandes add constraint commandes_statut_check check (statut in ('en_attente','prise_en_charge','en_livraison','livree','annulee'));
