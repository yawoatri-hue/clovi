-- Clovi : création d'une école, invitations, membres, réglages sensibles (lot 1).

-- Le journal ne s'écrit que pour une école dont on est membre (ou en assistance)
create or replace function public.journaliser(p_ecole uuid, p_action text, p_objet_type text default null, p_objet_id uuid default null, p_avant jsonb default null, p_apres jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.est_membre(p_ecole) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  perform public.ecrire_journal(p_ecole, p_action, p_objet_type, p_objet_id, p_avant, p_apres);
end $$;
revoke execute on function public.ecrire_journal(uuid, text, text, uuid, jsonb, jsonb) from public, anon, authenticated;

-- Slug unique à partir du nom
create or replace function public.slug_libre(p_nom text) returns text
language plpgsql stable security definer set search_path = public, extensions as $$
declare base text; s text; n int := 1;
begin
  base := trim(both '-' from regexp_replace(lower(unaccent(p_nom)), '[^a-z0-9]+', '-', 'g'));
  base := regexp_replace(base, '^(groupe-scolaire|ecole|complexe-scolaire|college|lycee|cours)-', '');
  if base = '' then base := 'ecole'; end if;
  base := left(base, 40);
  s := base;
  while exists (select 1 from ecoles where slug = s) or s in ('admin', 'p', 'r', 'api', 'auth', 'ecoles', 'connexion', 'inscription', 'invitation', 'dev', 'mot-de-passe-oublie', 'reinitialiser', 'aide', 'marque', '_next') loop
    n := n + 1; s := base || '-' || n;
  end loop;
  return s;
end $$;

-- Année scolaire en cours à une date : du 01/09 au 31/07
create or replace function public.annee_scolaire_de(p_jour date, out nom text, out debut date, out fin date)
language sql immutable as $$
  select y::text || '-' || (y + 1)::text, make_date(y, 9, 1), make_date(y + 1, 7, 31)
  from (select case when extract(month from p_jour) >= 8 then extract(year from p_jour)::int else extract(year from p_jour)::int - 1 end as y) a
$$;

-- Préparer une école neuve : 5 rappels, 4 cycles, l'année ouverte, l'abonnement d'essai
create or replace function public.preparer_ecole(p_ecole uuid) returns void
language plpgsql security definer set search_path = public as $$
declare v_essai int; v_formule uuid; v_prix bigint; v_jour date; a record;
begin
  select fuseau into strict a from ecoles where id = p_ecole;
  v_jour := (now() at time zone a.fuseau)::date;

  insert into rappels (ecole_id, ordre, moment, jours, heure, version) values
    (p_ecole, 1, 'avant', 7, '08:00', 1),
    (p_ecole, 2, 'avant', 3, '08:00', 2),
    (p_ecole, 3, 'jour_meme', null, '07:30', 1),
    (p_ecole, 4, 'apres', 7, '09:00', 1),
    (p_ecole, 5, 'apres', 15, '09:00', 2);

  insert into cycles (ecole_id, nom, couleur, ordre) values
    (p_ecole, 'Maternelle', 'cycle-1', 1), (p_ecole, 'Primaire', 'cycle-2', 2),
    (p_ecole, 'Collège', 'cycle-3', 3), (p_ecole, 'Lycée', 'cycle-4', 4);

  insert into annees_scolaires (ecole_id, nom, debut, fin, statut)
  select p_ecole, x.nom, x.debut, x.fin, 'ouverte' from public.annee_scolaire_de(v_jour) x;

  select duree_essai_jours into v_essai from reglages_plateforme where id = 1;
  select id, coalesce(prix_mensuel, 0) into v_formule, v_prix from formules where actif order by ordre limit 1;
  if v_formule is not null then
    insert into abonnements (ecole_id, formule_id, prix_mensuel, fin_essai_le, prochaine_facture_le)
    values (p_ecole, v_formule, v_prix, v_jour + coalesce(v_essai, 30), v_jour + coalesce(v_essai, 30));
  end if;
end $$;
revoke execute on function public.preparer_ecole(uuid) from public, anon, authenticated;

-- « Créer un compte école » : la personne connectée devient administrateur d'une école en essai
create or replace function public.creer_ecole(p_nom text, p_pays text) returns table (id uuid, slug text)
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_slug text; p record; pi record;
begin
  if auth.uid() is null then raise exception 'Connexion requise.' using errcode = '42501'; end if;
  if coalesce(trim(p_nom), '') = '' then raise exception 'Obligatoire.' using errcode = '22023'; end if;
  select * into pi from public.pays_infos(p_pays);
  if pi.indicatif is null then raise exception 'Pays inconnu.' using errcode = '22023'; end if;
  select * into strict p from profils where profils.id = auth.uid();

  v_slug := public.slug_libre(p_nom);
  insert into ecoles (nom, slug, pays, indicatif, fuseau, contact_civilite, contact_nom, contact_fonction, contact_telephone)
  values (trim(p_nom), v_slug, p_pays, pi.indicatif, pi.fuseau, 'M.', trim(p.prenom || ' ' || p.nom), '', '')
  returning ecoles.id into v_id;

  insert into membres (ecole_id, user_id, email, role, statut) values (v_id, auth.uid(), p.email, 'administrateur', 'actif');
  perform public.preparer_ecole(v_id);
  update profils set ecole_courante_id = v_id where profils.id = auth.uid();
  perform public.ecrire_journal(v_id, 'ecole.creer', 'ecole', v_id, null, jsonb_build_object('nom', p_nom, 'pays', p_pays));
  return query select v_id, v_slug;
end $$;
grant execute on function public.creer_ecole(text, text) to authenticated;

-- ---------------------------------------------------------------- Invitations (jeton envoyé par e-mail, seule l'empreinte est gardée)
create or replace function public.inviter_membre(p_ecole uuid, p_email text, p_acces jsonb, p_jeton_hash text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_email text := lower(trim(p_email)); m record;
begin
  if not (public.droit(p_ecole, 'parametres', 'modifier') and public.ecole_ecrivable(p_ecole)) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  select * into m from membres where ecole_id = p_ecole and email = v_email;
  if found and m.statut <> 'desactive' then
    raise exception 'Cette personne fait déjà partie de l''école.' using errcode = 'P0001', hint = 'deja_membre';
  end if;
  if found then
    update membres set statut = 'invite', role = 'membre', acces = p_acces, user_id = null, invitation_jeton_hash = p_jeton_hash,
           invitation_expire_le = now() + interval '7 days', invite_par = auth.uid()
     where membres.id = m.id returning membres.id into v_id;
  else
    insert into membres (ecole_id, email, role, acces, statut, invitation_jeton_hash, invitation_expire_le, invite_par)
    values (p_ecole, v_email, 'membre', p_acces, 'invite', p_jeton_hash, now() + interval '7 days', auth.uid())
    returning membres.id into v_id;
  end if;
  perform public.ecrire_journal(p_ecole, 'membre.inviter', 'membre', v_id, null, jsonb_build_object('email', v_email, 'acces', p_acces));
  return v_id;
end $$;
grant execute on function public.inviter_membre(uuid, text, jsonb, text) to authenticated;

create or replace function public.renouveler_invitation(p_membre uuid, p_jeton_hash text)
returns void language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into strict m from membres where id = p_membre;
  if not (public.droit(m.ecole_id, 'parametres', 'modifier') and public.ecole_ecrivable(m.ecole_id)) or m.statut <> 'invite' then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  update membres set invitation_jeton_hash = p_jeton_hash, invitation_expire_le = now() + interval '7 days' where id = p_membre;
  perform public.ecrire_journal(m.ecole_id, 'membre.renvoyer_invitation', 'membre', p_membre);
end $$;
grant execute on function public.renouveler_invitation(uuid, text) to authenticated;

-- Lecture publique d'une invitation (page [1.3]) : seulement ce que la page affiche
create or replace function public.lire_invitation(p_jeton_hash text)
returns table (ecole_nom text, ecole_slug text, invite_par text, email text, acces jsonb, valide boolean, compte_existe boolean)
language sql stable security definer set search_path = public as $$
  select e.nom, e.slug, coalesce(nullif(trim(p.prenom || ' ' || p.nom), ''), 'L''administrateur'), m.email, m.acces,
         (m.statut = 'invite' and m.invitation_expire_le > now()),
         exists (select 1 from auth.users u where lower(u.email) = m.email)
  from membres m join ecoles e on e.id = m.ecole_id left join profils p on p.id = m.invite_par
  where m.invitation_jeton_hash = p_jeton_hash
$$;
grant execute on function public.lire_invitation(text) to anon, authenticated;

create or replace function public.accepter_invitation(p_jeton_hash text)
returns text language plpgsql security definer set search_path = public as $$
declare m record; v_email text; v_slug text;
begin
  if auth.uid() is null then raise exception 'Connexion requise.' using errcode = '42501'; end if;
  select lower(email) into v_email from auth.users where id = auth.uid();
  select * into m from membres where invitation_jeton_hash = p_jeton_hash for update;
  if not found or m.statut <> 'invite' or m.invitation_expire_le <= now() then
    raise exception 'Cette invitation n''est plus valable. Demandez-en une nouvelle à l''administrateur.' using errcode = 'P0001', hint = 'invitation_invalide';
  end if;
  if m.email <> v_email then
    raise exception 'Cette invitation a été envoyée à une autre adresse e-mail.' using errcode = 'P0001', hint = 'autre_email';
  end if;
  update membres set user_id = auth.uid(), statut = 'actif', invitation_jeton_hash = null, invitation_expire_le = null where id = m.id;
  update profils set ecole_courante_id = m.ecole_id where id = auth.uid();
  select slug into v_slug from ecoles where id = m.ecole_id;
  insert into notifications (ecole_id, type, titre, lien)
  select m.ecole_id, 'invitation_acceptee',
         coalesce(nullif(trim(p.prenom || ' ' || p.nom), ''), m.email) || ' a rejoint l''école',
         '/' || v_slug || '/parametres/membres'
  from profils p where p.id = auth.uid();
  perform public.ecrire_journal(m.ecole_id, 'membre.accepter_invitation', 'membre', m.id);
  return v_slug;
end $$;
grant execute on function public.accepter_invitation(text) to authenticated;

-- ---------------------------------------------------------------- Membres : accès, retrait, transfert du rôle
create or replace function public.modifier_acces_membre(p_membre uuid, p_acces jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into strict m from membres where id = p_membre;
  if not (public.droit(m.ecole_id, 'parametres', 'modifier') and public.ecole_ecrivable(m.ecole_id)) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  update membres set acces = p_acces where id = p_membre;
  perform public.ecrire_journal(m.ecole_id, 'membre.modifier_acces', 'membre', p_membre, m.acces, p_acces);
end $$;
grant execute on function public.modifier_acces_membre(uuid, jsonb) to authenticated;

create or replace function public.retirer_membre(p_membre uuid)
returns void language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into strict m from membres where id = p_membre;
  if not ((public.droit(m.ecole_id, 'parametres', 'modifier') or m.user_id = auth.uid()) and public.ecole_ecrivable(m.ecole_id)) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  update membres set statut = 'desactive', invitation_jeton_hash = null, invitation_expire_le = null where id = p_membre;
  perform public.ecrire_journal(m.ecole_id, 'membre.retirer', 'membre', p_membre, to_jsonb(m) - 'invitation_jeton_hash', null);
end $$;
grant execute on function public.retirer_membre(uuid) to authenticated;

-- Donner le rôle d'administrateur à un membre actif (2 au plus) ; p_quitter = l'administrateur actuel redevient membre
create or replace function public.transferer_admin(p_membre uuid, p_quitter boolean default false)
returns void language plpgsql security definer set search_path = public as $$
declare m record; moi uuid;
begin
  select * into strict m from membres where id = p_membre;
  if not (public.droit(m.ecole_id, 'parametres', 'modifier') and public.ecole_ecrivable(m.ecole_id)) or m.statut <> 'actif' then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  select id into moi from membres where ecole_id = m.ecole_id and user_id = auth.uid() and statut = 'actif';
  if p_quitter and moi is not null then
    -- on libère d'abord la place puis on redevient membre avec tous les accès en « modifier »
    update membres set role = 'administrateur' where id = p_membre and (select count(*) from membres where ecole_id = m.ecole_id and role = 'administrateur' and statut <> 'desactive') < 2;
    if not found then
      update membres set role = 'membre', acces = '{"accueil":"modifier","eleves":"modifier","frais":"modifier","paiements":"modifier","relances":"modifier","recus":"modifier","rapports":"modifier"}'::jsonb where id = moi;
      update membres set role = 'administrateur' where id = p_membre;
    else
      update membres set role = 'membre', acces = '{"accueil":"modifier","eleves":"modifier","frais":"modifier","paiements":"modifier","relances":"modifier","recus":"modifier","rapports":"modifier"}'::jsonb where id = moi;
    end if;
  else
    update membres set role = 'administrateur' where id = p_membre;
  end if;
  perform public.ecrire_journal(m.ecole_id, 'membre.transferer_admin', 'membre', p_membre, null, jsonb_build_object('quitter', p_quitter));
end $$;
grant execute on function public.transferer_admin(uuid, boolean) to authenticated;

-- ---------------------------------------------------------------- Paramètres > Paiement
-- Compte marchand : la clé va dans Vault, la table ne garde que la référence et l'identifiant masqué
create or replace function public.enregistrer_compte_marchand(p_ecole uuid, p_agregateur text, p_site text, p_cle text)
returns void language plpgsql security definer set search_path = public, vault as $$
declare v_secret uuid; v_ancien record; v_aff text;
begin
  if not (public.est_admin(p_ecole) and not public.en_assistance(p_ecole) and public.ecole_ecrivable(p_ecole)) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  if coalesce(trim(p_site), '') = '' or coalesce(trim(p_cle), '') = '' then
    raise exception 'Obligatoire.' using errcode = '22023';
  end if;
  v_aff := case when length(trim(p_site)) > 7 then left(trim(p_site), 4) || ' ••• ' || right(trim(p_site), 3) else '••• ' || right(trim(p_site), 2) end;
  select * into v_ancien from comptes_marchands where ecole_id = p_ecole and statut <> 'delie';
  v_secret := vault.create_secret(trim(p_cle), 'cle_' || p_ecole || '_' || extract(epoch from now())::bigint, 'Clé API agrégateur');
  if found then
    update comptes_marchands set statut = 'delie' where id = v_ancien.id;
  end if;
  insert into comptes_marchands (ecole_id, agregateur, identifiant_site, identifiant_affiche, cle_api_secret_id, statut, relie_le)
  values (p_ecole, p_agregateur, trim(p_site), v_aff, v_secret, 'relie', now());
  perform public.ecrire_journal(p_ecole, 'parametres.paiement.relier', 'compte_marchand', null, null, jsonb_build_object('agregateur', p_agregateur, 'site', v_aff));
end $$;
grant execute on function public.enregistrer_compte_marchand(uuid, text, text, text) to authenticated;

create or replace function public.delier_compte_marchand(p_ecole uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not (public.est_admin(p_ecole) and public.ecole_ecrivable(p_ecole)) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  update comptes_marchands set statut = 'delie' where ecole_id = p_ecole and statut <> 'delie';
  perform public.ecrire_journal(p_ecole, 'parametres.paiement.delier', 'compte_marchand');
end $$;
grant execute on function public.delier_compte_marchand(uuid) to authenticated;

-- Préfixe et prochain numéro des reçus (supérieur au dernier utilisé)
create or replace function public.regler_numero_recu(p_ecole uuid, p_prefixe text, p_prochain int)
returns void language plpgsql security definer set search_path = public as $$
declare v_annee int; v_dernier int;
begin
  if not (public.droit(p_ecole, 'parametres', 'modifier') and public.ecole_ecrivable(p_ecole)) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  select extract(year from debut)::int into v_annee from annees_scolaires where ecole_id = p_ecole and statut = 'ouverte';
  v_annee := coalesce(v_annee, extract(year from now())::int);
  select coalesce(max(dernier_utilise), 0) into v_dernier from compteurs where ecole_id = p_ecole and type = 'recu' and annee = v_annee;
  if p_prochain <= coalesce(v_dernier, 0) then
    raise exception 'Le dernier reçu porte le n° % : choisissez % ou plus.', v_dernier, v_dernier + 1 using errcode = 'P0001', hint = 'numero_recu';
  end if;
  update ecoles set recu_prefixe = upper(p_prefixe) where id = p_ecole;
  insert into compteurs (ecole_id, type, annee, prochain, dernier_utilise) values (p_ecole, 'recu', v_annee, p_prochain, 0)
  on conflict (coalesce(ecole_id, '00000000-0000-0000-0000-000000000000'::uuid), type, annee) do update set prochain = excluded.prochain;
  perform public.ecrire_journal(p_ecole, 'parametres.paiement.numero_recu', 'ecole', p_ecole, null, jsonb_build_object('prefixe', upper(p_prefixe), 'prochain', p_prochain));
end $$;
grant execute on function public.regler_numero_recu(uuid, text, int) to authenticated;

-- Zone dangereuse : « Fermer le compte » en tapant le nom de l'école
create or replace function public.demander_fermeture(p_ecole uuid, p_nom_tape text)
returns void language plpgsql security definer set search_path = public as $$
declare e record;
begin
  select * into strict e from ecoles where id = p_ecole;
  if not public.est_admin(p_ecole) or public.en_assistance(p_ecole) then
    raise exception 'Accès refusé.' using errcode = '42501';
  end if;
  if trim(p_nom_tape) <> e.nom then
    raise exception 'Le nom ne correspond pas.' using errcode = 'P0001', hint = 'nom_different';
  end if;
  update ecoles set fermeture_demandee_le = now(), statut = 'fermee', envois_suspendus = true where id = p_ecole;
  perform public.ecrire_journal(p_ecole, 'ecole.fermer', 'ecole', p_ecole);
end $$;
grant execute on function public.demander_fermeture(uuid, text) to authenticated;

-- Changer d'école : retenir la dernière école ouverte
create or replace function public.ouvrir_ecole(p_ecole uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.est_membre(p_ecole) then
    update profils set ecole_courante_id = p_ecole where id = auth.uid();
  end if;
end $$;
grant execute on function public.ouvrir_ecole(uuid) to authenticated;

-- Espaces de fichiers (spec §9.2, §9.3)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('images-publiques', 'images-publiques', true, 2097152, array['image/webp']),
       ('documents', 'documents', false, 5242880, null)
on conflict (id) do nothing;
