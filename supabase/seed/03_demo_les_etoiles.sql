-- Jeu de démo (lot 1) : Groupe scolaire Les Étoiles, ses membres, ses réglages, ses classes.
-- Les élèves, frais et paiements arrivent au lot 2 (spec §11.1 points 28 et 29).
-- Mot de passe de tous les comptes de démo : Etoiles2026!

create or replace function pg_temp.compte(p_id uuid, p_email text, p_prenom text, p_nom text) returns void
language plpgsql as $$
begin
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  values ('00000000-0000-0000-0000-000000000000', p_id, 'authenticated', 'authenticated', p_email,
    extensions.crypt('Etoiles2026!', extensions.gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', jsonb_build_object('prenom', p_prenom, 'nom', p_nom), now(), now(), '', '', '', '')
  on conflict (id) do nothing;
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), p_id, p_id::text, jsonb_build_object('sub', p_id::text, 'email', p_email, 'email_verified', true), 'email', now(), now(), now())
  on conflict do nothing;
end $$;

select pg_temp.compte('11111111-0000-4000-a000-000000000001', 'afi.koffi@lesetoiles.tg', 'Afi', 'Koffi');
select pg_temp.compte('11111111-0000-4000-a000-000000000002', 'k.amouzou@lesetoiles.tg', 'Koffi', 'Amouzou');
select pg_temp.compte('11111111-0000-4000-a000-000000000003', 'esi.lawson@lesetoiles.tg', 'Esi', 'Lawson');
update public.profils set telephone = '+22890451233' where id = '11111111-0000-4000-a000-000000000001';

do $$
declare
  e uuid := '22222222-0000-4000-a000-000000000001';
  an uuid;
  cy record;
  k int;
  cls text[];
begin
  insert into public.ecoles (id, nom, slug, pays, indicatif, fuseau, ville, adresse,
    contact_civilite, contact_nom, contact_fonction, contact_telephone, identifiants_legaux, statut, jours_envoi)
  values (e, 'Groupe scolaire Les Étoiles', 'les-etoiles', 'TG', '+228', 'Africa/Lome', 'Lomé', 'Rue des Cocotiers, Bè, Lomé',
    'M.', 'Koffi Amouzou', 'Économe', '+22890123456',
    '[{"nom":"RCCM","numero":"TG-LOM 2019 B 01234"},{"nom":"NIF","numero":"1000456789"}]', 'active', '{1,2,3,4,5,6}');

  insert into public.membres (ecole_id, user_id, email, role, acces, statut) values
    (e, '11111111-0000-4000-a000-000000000001', 'afi.koffi@lesetoiles.tg', 'administrateur', '{}', 'actif'),
    (e, '11111111-0000-4000-a000-000000000002', 'k.amouzou@lesetoiles.tg', 'membre',
       '{"accueil":"voir","eleves":"modifier","frais":"aucun","paiements":"modifier","relances":"modifier","recus":"voir","rapports":"voir"}', 'actif'),
    (e, '11111111-0000-4000-a000-000000000003', 'esi.lawson@lesetoiles.tg', 'membre',
       '{"accueil":"voir","eleves":"aucun","frais":"aucun","paiements":"aucun","relances":"aucun","recus":"aucun","rapports":"aucun"}', 'actif');
  insert into public.membres (ecole_id, email, role, acces, statut, invitation_jeton_hash, invitation_expire_le, invite_par) values
    (e, 'yao.mensah@gmail.com', 'membre',
       '{"accueil":"aucun","eleves":"aucun","frais":"aucun","paiements":"aucun","relances":"aucun","recus":"voir","rapports":"aucun"}', 'invite',
       encode(sha256('demo-invitation-yao'::bytea), 'hex'), now() + interval '7 days', '11111111-0000-4000-a000-000000000001');

  update public.profils set ecole_courante_id = e where id in ('11111111-0000-4000-a000-000000000001', '11111111-0000-4000-a000-000000000002', '11111111-0000-4000-a000-000000000003');

  -- Rappels de l'école (valeurs par défaut)
  insert into public.rappels (ecole_id, ordre, moment, jours, heure, version) values
    (e, 1, 'avant', 7, '08:00', 1), (e, 2, 'avant', 3, '08:00', 2), (e, 3, 'jour_meme', null, '07:30', 1),
    (e, 4, 'apres', 7, '09:00', 1), (e, 5, 'apres', 15, '09:00', 2);
  insert into public.pauses_ecole (ecole_id, du, au) values (e, '2026-12-19', '2027-01-04');

  -- Année 2026-2027, cycles et classes
  insert into public.annees_scolaires (ecole_id, nom, debut, fin, statut) values (e, '2026-2027', '2026-09-01', '2027-06-30', 'ouverte') returning id into an;
  insert into public.cycles (ecole_id, nom, couleur, ordre) values
    (e, 'Maternelle', 'cycle-1', 1), (e, 'Primaire', 'cycle-2', 2), (e, 'Collège', 'cycle-3', 3), (e, 'Lycée', 'cycle-4', 4);
  k := 0;
  for cy in select id, nom from public.cycles where ecole_id = e order by ordre loop
    cls := case cy.nom
      when 'Maternelle' then array['PS', 'MS', 'GS']
      when 'Primaire' then array['CP1', 'CP2', 'CE1', 'CE2', 'CM1 A', 'CM1 B', 'CM2 A', 'CM2 B']
      when 'Collège' then array['6e', '5e', '4e', '3e']
      else array['2nde', '1re', 'Tle'] end;
    for i in 1 .. array_length(cls, 1) loop
      k := k + 1;
      insert into public.classes (ecole_id, annee_id, cycle_id, niveau, nom, ordre)
      values (e, an, cy.id, regexp_replace(cls[i], ' [A-Z]$', ''), cls[i], k);
    end loop;
  end loop;
  -- Classe suivante : la classe de niveau suivant (première lettre de groupe gardée)
  update public.classes c set classe_suivante_id = (
    select n.id from public.classes n where n.annee_id = c.annee_id and n.ordre > c.ordre
      and n.niveau <> c.niveau order by n.ordre limit 1)
  where c.ecole_id = e and c.nom <> 'Tle';

  -- Abonnement : formule Croissance, à jour
  insert into public.abonnements (ecole_id, formule_id, prix_mensuel, prochaine_facture_le)
  values (e, '00000000-0000-4000-a000-000000000002', 30000, '2027-01-01');
  insert into public.factures (numero, ecole_id, libelle, periode_debut, periode_fin, prix_unitaire, montant_ht, montant, client, entreprise, statut, emise_le, echeance_le, payee_le, mode, jeton_paiement)
  select 'FAC-2026-' || n, e, 'Abonnement Clovi, formule Croissance (201 à 500 élèves), ' || m, d, (d + interval '1 month' - interval '1 day')::date,
         30000, 30000, 30000, '{"nom":"Groupe scolaire Les Étoiles"}', '{"nom":"Clovi"}', 'payee', d, d + 15, d + interval '2 days', 'mobile_money', 'demo' || n || 'xxxxxxxxxxxxxx'
  from (values ('0047', 'décembre 2026', date '2026-12-01'), ('0031', 'novembre 2026', date '2026-11-01'), ('0018', 'octobre 2026', date '2026-10-01')) v(n, m, d);

  -- Compte marchand CinetPay relié (clé de démonstration dans Vault)
  insert into public.comptes_marchands (ecole_id, agregateur, identifiant_site, identifiant_affiche, cle_api_secret_id, statut, relie_le)
  values (e, 'cinetpay', '5864221', '5864 ••• 221', vault.create_secret('demo-cle-cinetpay', 'cle_demo_les_etoiles', 'Clé de démonstration'), 'relie', '2026-09-02');

  -- Numéro de reçu : 142 reçus déjà émis, le prochain est le 143
  insert into public.compteurs (ecole_id, type, annee, prochain, dernier_utilise) values (e, 'recu', 2026, 143, 142);
end $$;
