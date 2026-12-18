-- Clovi : fonctions de droit (spec §5.2), journal, numérotation, règles des membres, RLS.

-- ---------------------------------------------------------------- Pays : indicatif et fuseau déduits
create or replace function public.pays_infos(p_pays text, out indicatif text, out fuseau text)
language sql immutable as $$
  select i, f from (values
    ('TG', '+228', 'Africa/Lome'), ('BJ', '+229', 'Africa/Porto-Novo'), ('CI', '+225', 'Africa/Abidjan'),
    ('SN', '+221', 'Africa/Dakar'), ('BF', '+226', 'Africa/Ouagadougou'), ('ML', '+223', 'Africa/Bamako'),
    ('NE', '+227', 'Africa/Niamey'), ('GW', '+245', 'Africa/Bissau')
  ) as p(c, i, f) where c = p_pays
$$;

-- ---------------------------------------------------------------- Fonctions de droit
create or replace function public.est_equipe() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from equipe where user_id = auth.uid() and statut = 'actif')
$$;

create or replace function public.droit_equipe(p_menu text, p_niveau text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from equipe e where e.user_id = auth.uid() and e.statut = 'actif'
      and (e.role = 'proprietaire'
           or (p_menu <> 'parametres' and case p_niveau
                 when 'voir' then coalesce(e.acces ->> p_menu, 'aucun') in ('voir', 'modifier')
                 else coalesce(e.acces ->> p_menu, 'aucun') = 'modifier' end))
  )
$$;

create or replace function public.en_assistance(p_ecole uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from sessions_assistance s
    where s.ecole_id = p_ecole and s.equipe_user_id = auth.uid() and s.fin is null
      and s.derniere_activite > now() - interval '2 hours'
  ) and public.est_equipe()
$$;

create or replace function public.est_membre(p_ecole uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from membres m where m.ecole_id = p_ecole and m.user_id = auth.uid() and m.statut = 'actif')
      or public.en_assistance(p_ecole)
$$;

create or replace function public.est_admin(p_ecole uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from membres m where m.ecole_id = p_ecole and m.user_id = auth.uid() and m.statut = 'actif' and m.role = 'administrateur')
      or public.en_assistance(p_ecole)
$$;

-- droit(école, module, niveau) : administrateur actif, membre actif avec un niveau suffisant, ou équipe en assistance.
-- Modules : accueil, eleves, frais, paiements, relances, recus, rapports ; parametres = administrateur seulement.
create or replace function public.droit(p_ecole uuid, p_module text, p_niveau text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from membres m
    where m.ecole_id = p_ecole and m.user_id = auth.uid() and m.statut = 'actif'
      and (m.role = 'administrateur'
           or (p_module <> 'parametres' and case p_niveau
                 when 'voir' then coalesce(m.acces ->> p_module, 'aucun') in ('voir', 'modifier')
                 else coalesce(m.acces ->> p_module, 'aucun') = 'modifier' end))
  ) or public.en_assistance(p_ecole)
$$;

create or replace function public.ecole_ecrivable(p_ecole uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from ecoles where id = p_ecole and statut in ('essai', 'active'))
$$;

-- ---------------------------------------------------------------- Journal (jamais modifié ni supprimé)
create or replace function public.ecrire_journal(p_ecole uuid, p_action text, p_objet_type text default null, p_objet_id uuid default null, p_avant jsonb default null, p_apres jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
declare v_assistance uuid;
begin
  select id into v_assistance from sessions_assistance
   where ecole_id = p_ecole and equipe_user_id = auth.uid() and fin is null
   order by debut desc limit 1;
  insert into journal (ecole_id, acteur_id, assistance_id, action, objet_type, objet_id, avant, apres)
  values (p_ecole, auth.uid(), v_assistance, p_action, p_objet_type, p_objet_id, p_avant, p_apres);
end $$;

create or replace function public.journal_intouchable() returns trigger
language plpgsql as $$
begin
  raise exception 'Le journal ne se modifie pas.';
end $$;
create trigger journal_pas_de_modif before update or delete on public.journal
  for each row execute function public.journal_intouchable();

-- ---------------------------------------------------------------- Numérotation sans trou (spec §6.1)
-- update … returning dans la transaction de l'appelant : une transaction annulée ne consomme pas de numéro.
create or replace function public.prendre_numero(p_ecole uuid, p_type text, p_annee int default 0)
returns int language plpgsql security definer set search_path = public as $$
declare v int;
begin
  insert into compteurs (ecole_id, type, annee, prochain) values (p_ecole, p_type, p_annee, 1)
  on conflict (coalesce(ecole_id, '00000000-0000-0000-0000-000000000000'::uuid), type, annee) do nothing;
  update compteurs set prochain = prochain + 1, dernier_utilise = prochain
   where coalesce(ecole_id, '00000000-0000-0000-0000-000000000000'::uuid) = coalesce(p_ecole, '00000000-0000-0000-0000-000000000000'::uuid)
     and type = p_type and annee = p_annee
  returning prochain - 1 into v;
  return v;
end $$;
revoke execute on function public.prendre_numero(uuid, text, int) from public, anon, authenticated;

-- ---------------------------------------------------------------- Membres : 2 administrateurs maximum, jamais aucun
create or replace function public.membres_regles() returns trigger
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if tg_op in ('INSERT', 'UPDATE') and new.role = 'administrateur' and new.statut <> 'desactive' then
    select count(*) into n from membres
     where ecole_id = new.ecole_id and role = 'administrateur' and statut <> 'desactive' and id <> new.id;
    if n >= 2 then
      raise exception '2 administrateurs maximum.' using errcode = 'P0001', hint = 'max_admins';
    end if;
  end if;
  if tg_op in ('UPDATE', 'DELETE') and old.role = 'administrateur' and old.statut = 'actif'
     and (tg_op = 'DELETE' or new.role <> 'administrateur' or new.statut <> 'actif') then
    select count(*) into n from membres
     where ecole_id = old.ecole_id and role = 'administrateur' and statut = 'actif' and id <> old.id;
    if n = 0 then
      raise exception 'Transférez d''abord le rôle d''administrateur.' using errcode = 'P0001', hint = 'dernier_admin';
    end if;
  end if;
  return coalesce(new, old);
end $$;
create trigger membres_regles before insert or update or delete on public.membres
  for each row execute function public.membres_regles();

-- ---------------------------------------------------------------- Profil créé avec le compte
create or replace function public.nouveau_profil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profils (id, prenom, nom, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'prenom', ''), coalesce(new.raw_user_meta_data ->> 'nom', ''), new.email)
  on conflict (id) do nothing;
  return new;
end $$;
create trigger auth_nouveau_profil after insert on auth.users
  for each row execute function public.nouveau_profil();

create or replace function public.profil_email_suit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update profils set email = new.email where id = new.id and email is distinct from new.email;
  return new;
end $$;
create trigger auth_email_suit after update of email on auth.users
  for each row execute function public.profil_email_suit();

-- ---------------------------------------------------------------- RLS : activée sur toutes les tables
do $$
declare t text;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- Profils : soi-même, et les membres de ses écoles
create policy profils_lire on public.profils for select to authenticated using (
  id = auth.uid()
  or exists (select 1 from membres a join membres b on a.ecole_id = b.ecole_id
             where a.user_id = auth.uid() and a.statut = 'actif' and b.user_id = profils.id)
  or public.est_equipe()
);
create policy profils_modifier on public.profils for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Écoles : les membres lisent ; l'administrateur modifie (Paramètres)
create policy ecoles_lire on public.ecoles for select to authenticated using (public.est_membre(id) or public.est_equipe());
create policy ecoles_modifier on public.ecoles for update to authenticated
  using (public.droit(id, 'parametres', 'modifier'))
  with check (public.droit(id, 'parametres', 'modifier') and public.ecole_ecrivable(id));

-- Membres : lus par les membres de l'école ; écrits par l'administrateur
create policy membres_lire on public.membres for select to authenticated using (public.est_membre(ecole_id) or user_id = auth.uid());
create policy membres_ecrire on public.membres for all to authenticated
  using (public.droit(ecole_id, 'parametres', 'modifier'))
  with check (public.droit(ecole_id, 'parametres', 'modifier') and public.ecole_ecrivable(ecole_id));

-- Tables d'école réglées dans Paramètres (lues par tous les membres)
do $$
declare t text;
begin
  foreach t in array array['annees_scolaires', 'cycles', 'classes', 'pauses_ecole', 'rappels'] loop
    execute format('create policy %I on public.%I for select to authenticated using (public.est_membre(ecole_id))', t || '_lire', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (public.droit(ecole_id, ''parametres'', ''modifier'') and public.ecole_ecrivable(ecole_id))', t || '_ajouter', t);
    execute format('create policy %I on public.%I for update to authenticated using (public.droit(ecole_id, ''parametres'', ''modifier'')) with check (public.droit(ecole_id, ''parametres'', ''modifier'') and public.ecole_ecrivable(ecole_id))', t || '_modifier', t);
    execute format('create policy %I on public.%I for delete to authenticated using (public.droit(ecole_id, ''parametres'', ''modifier'') and public.ecole_ecrivable(ecole_id))', t || '_supprimer', t);
  end loop;
end $$;
-- Les rappels ne s'ajoutent ni ne se suppriment (5 fixes)
drop policy rappels_ajouter on public.rappels;
drop policy rappels_supprimer on public.rappels;

-- Comptes marchands : l'administrateur lit (jamais la clé, qui est dans Vault) ; écriture par le serveur seulement
create policy comptes_marchands_lire on public.comptes_marchands for select to authenticated using (public.droit(ecole_id, 'parametres', 'voir'));

-- Tables d'école par module : lecture « voir », écriture « modifier » (sauf tables d'argent)
do $$
declare r record;
begin
  for r in select * from (values
    ('familles', 'eleves', true), ('contacts', 'eleves', true), ('eleves', 'eleves', true), ('inscriptions', 'eleves', true),
    ('inscriptions_frais', 'eleves', true), ('remises', 'eleves', true), ('imports', 'eleves', true), ('import_lignes', 'eleves', true),
    ('frais', 'frais', true), ('frais_classes', 'frais', true), ('groupes_tarif', 'frais', true), ('groupes_tarif_classes', 'frais', true),
    ('tranches', 'frais', true), ('frais_rappels', 'frais', true),
    ('envois', 'relances', false), ('relances', 'relances', false), ('relance_echeances', 'relances', false),
    ('echeances', 'eleves', false), ('paiements', 'paiements', false), ('affectations', 'paiements', false),
    ('recus', 'recus', false), ('tentatives_paiement', 'paiements', false), ('liens_paiement', 'paiements', false),
    ('ouvertures_lien', 'relances', false)
  ) as x(tab, module, ecrit) loop
    execute format('create policy %I on public.%I for select to authenticated using (public.droit(ecole_id, %L, ''voir''))', r.tab || '_lire', r.tab, r.module);
    if r.ecrit then
      execute format('create policy %I on public.%I for insert to authenticated with check (public.droit(ecole_id, %L, ''modifier'') and public.ecole_ecrivable(ecole_id))', r.tab || '_ajouter', r.tab, r.module);
      execute format('create policy %I on public.%I for update to authenticated using (public.droit(ecole_id, %L, ''modifier'')) with check (public.droit(ecole_id, %L, ''modifier'') and public.ecole_ecrivable(ecole_id))', r.tab || '_modifier', r.tab, r.module, r.module);
    end if;
  end loop;
end $$;

-- Historique : visible par les membres de l'école
create policy historique_lire on public.historique for select to authenticated using (public.est_membre(ecole_id));
-- Journal : l'administrateur et l'équipe lisent ; écriture seulement par ecrire_journal
create policy journal_lire on public.journal for select to authenticated using ((ecole_id is not null and public.est_admin(ecole_id)) or public.est_equipe());
-- Compteurs : lus par l'administrateur (Prochain numéro de reçu)
create policy compteurs_lire on public.compteurs for select to authenticated using (ecole_id is not null and public.est_membre(ecole_id));

-- Notifications : les siennes, ou celles de tous les administrateurs de l'école
create policy notifications_lire on public.notifications for select to authenticated using (
  user_id = auth.uid() or (user_id is null and ecole_id is not null and public.est_admin(ecole_id)) or (ecole_id is null and public.est_equipe())
);
create policy notifications_lue on public.notifications for update to authenticated using (
  user_id = auth.uid() or (user_id is null and ecole_id is not null and public.est_admin(ecole_id))
) with check (true);

-- Plateforme
create policy formules_lire on public.formules for select to authenticated using (true);
create policy formules_equipe on public.formules for all to authenticated using (public.droit_equipe('formules', 'modifier')) with check (public.droit_equipe('formules', 'modifier'));
create policy textes_clovi_lire on public.textes_clovi for select to authenticated using (true);
create policy textes_clovi_equipe on public.textes_clovi for all to authenticated using (public.est_equipe()) with check (public.est_equipe());
create policy modeles_meta_equipe on public.modeles_meta for select to authenticated using (public.est_equipe());
create policy reglages_lire on public.reglages_plateforme for select to authenticated using (true);
create policy reglages_equipe on public.reglages_plateforme for update to authenticated using (public.droit_equipe('parametres', 'modifier')) with check (public.droit_equipe('parametres', 'modifier'));
create policy equipe_lire on public.equipe for select to authenticated using (public.est_equipe());
create policy equipe_ecrire on public.equipe for all to authenticated using (public.droit_equipe('parametres', 'modifier')) with check (public.droit_equipe('parametres', 'modifier'));
create policy abonnements_lire on public.abonnements for select to authenticated using (public.est_membre(ecole_id) or public.est_equipe());
create policy abonnements_equipe on public.abonnements for update to authenticated using (public.droit_equipe('ecoles', 'modifier')) with check (public.droit_equipe('ecoles', 'modifier'));
create policy factures_lire on public.factures for select to authenticated using (public.droit(ecole_id, 'parametres', 'voir') or public.est_equipe());
create policy ecole_commentaires_equipe on public.ecole_commentaires for all to authenticated using (public.est_equipe()) with check (public.est_equipe());
create policy sessions_assistance_equipe on public.sessions_assistance for select to authenticated using (public.est_equipe());
create policy tickets_lire on public.tickets for select to authenticated using (public.est_membre(ecole_id) or public.est_equipe());
create policy ticket_messages_lire on public.ticket_messages for select to authenticated using (
  exists (select 1 from tickets t where t.id = ticket_id and (public.est_membre(t.ecole_id) or public.est_equipe()))
);
create policy abonnements_push_soi on public.abonnements_push for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- file_envois, webhooks_recus : aucune politique (serveur seulement).
