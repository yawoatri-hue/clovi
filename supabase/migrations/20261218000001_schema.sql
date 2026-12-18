-- Clovi : schéma complet (spec §2). Tables seulement ; fonctions, droits et vues dans les migrations suivantes.

create extension if not exists pg_trgm;
create extension if not exists unaccent;

-- Déclencheur commun : modifie_le
create or replace function public.maj_modifie_le() returns trigger
language plpgsql as $$
begin
  new.modifie_le := now();
  return new;
end $$;

-- ---------------------------------------------------------------- §2.2 Plateforme et équipe

create table public.profils (
  id uuid primary key references auth.users(id) on delete cascade,
  prenom text not null default '',
  nom text not null default '',
  telephone text,
  email text not null,
  photo_chemin text,
  ecole_courante_id uuid,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);

create table public.equipe (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profils(id),
  email text not null unique,
  role text not null default 'membre' check (role in ('proprietaire', 'membre')),
  acces jsonb not null default '{}'::jsonb,
  peut_assister boolean not null default false,
  statut text not null default 'invite' check (statut in ('invite', 'actif', 'desactive')),
  invite_le timestamptz,
  notifications jsonb not null default '{}'::jsonb,
  telegram_chat_id text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create unique index equipe_un_proprietaire on public.equipe (role) where role = 'proprietaire';

create table public.reglages_plateforme (
  id int primary key default 1 check (id = 1),
  duree_essai_jours int not null default 30,
  delai_suspension_jours int not null default 15,
  paiement_mobile_money_actif boolean not null default true,
  paiement_carte_actif boolean not null default true,
  entreprise_nom text, entreprise_pays text, entreprise_ville text, entreprise_adresse text,
  entreprise_telephone text, entreprise_email_facturation text, entreprise_site text,
  entreprise_logo_chemin text,
  identifiants_legaux jsonb not null default '[]'::jsonb,
  facture_prefixe text not null default 'FAC',
  tva_taux numeric(5,2) not null default 0,
  facture_mention text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);

create table public.formules (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  eleves_min int not null check (eleves_min >= 0),
  eleves_max int check (eleves_max is null or eleves_max >= eleves_min),
  prix_mensuel bigint check (prix_mensuel is null or prix_mensuel >= 0),
  ordre int not null,
  actif boolean not null default true,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);

-- ---------------------------------------------------------------- §2.3 École, membres, réglages

create table public.ecoles (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (length(trim(nom)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  logo_chemin text,
  pays text not null check (pays in ('TG', 'BJ', 'CI', 'SN', 'BF', 'ML', 'NE', 'GW')),
  indicatif text not null,
  devise text not null default 'XOF',
  fuseau text not null,
  ville text,
  adresse text,
  contact_civilite text not null default 'M.' check (contact_civilite in ('M.', 'Mme')),
  contact_nom text not null default '',
  contact_fonction text not null default '',
  contact_telephone text not null default '',
  identifiants_legaux jsonb not null default '[]'::jsonb check (jsonb_typeof(identifiants_legaux) = 'array' and jsonb_array_length(identifiants_legaux) <= 6),
  statut text not null default 'essai' check (statut in ('essai', 'active', 'lecture_seule', 'suspendue', 'fermee')),
  fermeture_demandee_le timestamptz,
  lecture_seule_depuis date,
  mode_envoi text not null default 'manuel' check (mode_envoi in ('manuel', 'automatique')),
  envois_suspendus boolean not null default false,
  reessayer_echec boolean not null default true,
  prevenir_echecs boolean not null default true,
  jours_envoi int[] not null default '{1,2,3,4,5,6,7}',
  version_confirmation int not null default 1 check (version_confirmation between 1 and 3),
  payer_enfant_par_enfant boolean not null default true,
  recu_prefixe text not null default 'REC' check (recu_prefixe ~ '^[A-Z0-9]{1,8}$'),
  modes_acceptes text[] not null default '{mobile_money,virement,especes,autre}',
  consentement_parents boolean not null default false,
  notes_internes text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);

alter table public.profils add constraint profils_ecole_courante_fk foreign key (ecole_courante_id) references public.ecoles(id) on delete set null;

create table public.abonnements (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null unique references public.ecoles(id),
  formule_id uuid not null references public.formules(id),
  prix_mensuel bigint not null check (prix_mensuel >= 0),
  remise_pct int check (remise_pct between 0 and 100),
  periodicite text not null default 'mensuel' check (periodicite in ('mensuel', 'trimestriel', 'annuel')),
  fin_essai_le date,
  prochaine_facture_le date,
  acces_a_vie boolean not null default false,
  acces_a_vie_le date,
  acces_a_vie_montant bigint check (acces_a_vie_montant >= 0),
  acces_a_vie_note text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);

create table public.factures (
  id uuid primary key default gen_random_uuid(),
  numero text not null unique,
  ecole_id uuid not null references public.ecoles(id),
  type text not null default 'abonnement' check (type in ('abonnement', 'acces_a_vie')),
  libelle text not null,
  periode_debut date, periode_fin date,
  quantite int not null default 1,
  prix_unitaire bigint not null check (prix_unitaire >= 0),
  montant_ht bigint not null check (montant_ht >= 0),
  tva_taux numeric(5,2) not null default 0,
  tva_montant bigint not null default 0 check (tva_montant >= 0),
  montant bigint not null check (montant >= 0),
  client jsonb not null,
  entreprise jsonb not null,
  statut text not null default 'en_attente' check (statut in ('en_attente', 'payee', 'en_retard', 'annulee')),
  emise_le date not null,
  echeance_le date not null,
  payee_le timestamptz,
  mode text check (mode in ('mobile_money', 'carte', 'virement', 'especes', 'autre')),
  reference text,
  transaction_id text unique,
  jeton_paiement text not null unique,
  pdf_chemin text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index factures_ecole on public.factures (ecole_id, emise_le desc);

create table public.ecole_commentaires (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  auteur_id uuid not null references public.equipe(id),
  texte text not null check (length(texte) <= 2000),
  piece_chemin text,
  cree_le timestamptz not null default now()
);
create index ecole_commentaires_ecole on public.ecole_commentaires (ecole_id, cree_le desc);

create table public.sessions_assistance (
  id uuid primary key default gen_random_uuid(),
  equipe_user_id uuid not null references public.profils(id),
  ecole_id uuid not null references public.ecoles(id),
  debut timestamptz not null default now(),
  fin timestamptz,
  derniere_activite timestamptz not null default now()
);
create index sessions_assistance_ouvertes on public.sessions_assistance (equipe_user_id, ecole_id) where fin is null;

create table public.tickets (
  id uuid primary key default gen_random_uuid(),
  numero int not null unique,
  ecole_id uuid not null references public.ecoles(id),
  auteur_id uuid not null references public.profils(id),
  type text not null check (type in ('bug', 'question', 'suggestion')),
  titre text not null,
  description text not null check (length(trim(description)) > 0),
  statut text not null default 'nouveau' check (statut in ('nouveau', 'en_cours', 'resolu')),
  contexte jsonb not null default '{}'::jsonb,
  capture_chemin text,
  ferme_le timestamptz,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index tickets_ecole on public.tickets (ecole_id, cree_le desc);

create table public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets(id) on delete cascade,
  auteur_id uuid not null references public.profils(id),
  de_l_equipe boolean not null default false,
  texte text not null,
  piece_chemin text,
  cree_le timestamptz not null default now()
);

create table public.membres (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  user_id uuid references public.profils(id),
  email text not null,
  role text not null default 'membre' check (role in ('administrateur', 'membre')),
  acces jsonb not null default '{}'::jsonb,
  statut text not null default 'invite' check (statut in ('invite', 'actif', 'desactive')),
  invitation_jeton_hash text unique,
  invitation_expire_le timestamptz,
  invite_par uuid references public.profils(id),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (ecole_id, email)
);
create index membres_user on public.membres (user_id) where user_id is not null;

create table public.comptes_marchands (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  agregateur text not null check (agregateur in ('cinetpay', 'paydunya', 'fedapay', 'kkiapay')),
  identifiant_site text not null,
  identifiant_affiche text not null,
  cle_api_secret_id uuid not null,
  cle_hmac_secret_id uuid,
  statut text not null default 'relie' check (statut in ('relie', 'delie', 'erreur')),
  relie_le timestamptz,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create unique index comptes_marchands_un_actif on public.comptes_marchands (ecole_id) where statut <> 'delie';

create table public.annees_scolaires (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  nom text not null,
  debut date not null,
  fin date not null,
  statut text not null default 'ouverte' check (statut in ('ouverte', 'cloturee')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  check (fin > debut)
);
create unique index annees_une_ouverte on public.annees_scolaires (ecole_id) where statut = 'ouverte';
create index annees_ecole on public.annees_scolaires (ecole_id, debut);

create table public.cycles (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  nom text not null check (length(trim(nom)) > 0),
  couleur text not null default 'cycle-1' check (couleur in ('cycle-1', 'cycle-2', 'cycle-3', 'cycle-4')),
  ordre int not null,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index cycles_ecole on public.cycles (ecole_id, ordre);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  annee_id uuid not null references public.annees_scolaires(id),
  cycle_id uuid not null references public.cycles(id),
  niveau text not null check (length(trim(niveau)) > 0),
  nom text not null check (length(trim(nom)) > 0),
  ordre int not null,
  classe_suivante_id uuid references public.classes(id) on delete set null,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (annee_id, nom)
);
create index classes_ecole on public.classes (ecole_id, annee_id, ordre);

create table public.pauses_ecole (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  du date not null,
  au date not null,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  check (au >= du)
);
create index pauses_ecole_ecole on public.pauses_ecole (ecole_id, du);

create table public.textes_clovi (
  id uuid primary key default gen_random_uuid(),
  moment text not null check (moment in ('avant', 'jour_meme', 'apres', 'confirmation')),
  version int not null check (version between 1 and 3),
  nom text not null,
  texte text not null,
  meta_modele_id uuid,
  actif boolean not null default true,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (moment, version)
);

create table public.modeles_meta (
  id uuid primary key default gen_random_uuid(),
  nom_meta text not null unique,
  corps text not null,
  parametres jsonb not null default '[]'::jsonb,
  statut text not null default 'en_revue' check (statut in ('en_revue', 'approuve', 'refuse', 'desactive')),
  raison_refus text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
alter table public.textes_clovi add constraint textes_clovi_meta_fk foreign key (meta_modele_id) references public.modeles_meta(id);

create table public.rappels (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  ordre int not null check (ordre between 1 and 5),
  moment text not null check (moment in ('avant', 'jour_meme', 'apres')),
  jours int check (jours between 1 and 60),
  heure time not null,
  version int not null default 1 check (version between 1 and 3),
  actif boolean not null default true,
  priorite int generated always as (case moment when 'apres' then 3 when 'jour_meme' then 2 else 1 end) stored,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (ecole_id, ordre),
  check ((moment = 'jour_meme' and jours is null) or (moment <> 'jour_meme' and jours is not null))
);

create table public.abonnements_push (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profils(id) on delete cascade,
  ecole_id uuid references public.ecoles(id),
  endpoint text not null unique,
  cle_p256dh text not null,
  cle_auth text not null,
  cree_le timestamptz not null default now()
);

-- ---------------------------------------------------------------- §2.4 Élèves et familles

create table public.familles (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  nom text not null,
  pause_du date, pause_au date,
  pause_sans_fin boolean not null default false,
  pause_motif text,
  ne_plus_relancer boolean not null default false,
  ne_plus_relancer_motif text,
  notes text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index familles_ecole on public.familles (ecole_id);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  famille_id uuid not null references public.familles(id),
  role text not null default 'principal' check (role in ('principal', 'autre')),
  lien text not null default 'pere' check (lien in ('pere', 'mere', 'tuteur', 'autre')),
  civilite text not null default 'M.' check (civilite in ('M.', 'Mme')),
  prenom text, nom text,
  whatsapp text check (whatsapp is null or whatsapp ~ '^\+[1-9][0-9]{6,14}$'),
  email text,
  sans_whatsapp boolean not null default false,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index contacts_ecole on public.contacts (ecole_id, famille_id);
create unique index contacts_un_principal on public.contacts (famille_id) where role = 'principal';
create unique index contacts_whatsapp_principal on public.contacts (ecole_id, whatsapp) where role = 'principal' and whatsapp is not null;

create table public.eleves (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  famille_id uuid references public.familles(id),
  prenom text not null check (length(trim(prenom)) > 0),
  nom text not null check (length(trim(nom)) > 0),
  matricule text,
  statut text not null default 'actif' check (statut in ('actif', 'archive')),
  archive_le date,
  archive_motif text,
  notes text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (ecole_id, matricule)
);
create index eleves_ecole on public.eleves (ecole_id, famille_id);
create index eleves_recherche on public.eleves using gin ((prenom || ' ' || nom) gin_trgm_ops);

create table public.inscriptions (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  eleve_id uuid not null references public.eleves(id),
  annee_id uuid not null references public.annees_scolaires(id),
  classe_id uuid not null references public.classes(id),
  inscrit_le date not null default current_date,
  sorti_le date,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (eleve_id, annee_id)
);
create index inscriptions_ecole on public.inscriptions (ecole_id, annee_id, classe_id);

-- ---------------------------------------------------------------- §2.5 Frais, échéances, remises

create table public.frais (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  annee_id uuid not null references public.annees_scolaires(id),
  nom text not null check (length(trim(nom)) > 0),
  type text not null check (type in ('scolarite', 'inscription', 'cantine', 'transport', 'autre', 'reliquat')),
  qui_paie text not null check (qui_paie in ('toutes', 'certaines', 'inscrits')),
  rythme text not null check (rythme in ('une_fois', 'tranches', 'mensuel')),
  tarif text not null check (tarif in ('unique', 'cycle', 'niveau', 'classe')),
  jour_mensuel int check (jour_mensuel between 1 and 31),
  statut text not null default 'actif' check (statut in ('actif', 'archive')),
  relances_statut text not null default 'aucune' check (relances_statut in ('aucune', 'active', 'pause')),
  notes text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  check (rythme <> 'mensuel' or jour_mensuel is not null)
);
create index frais_ecole on public.frais (ecole_id, annee_id);

create table public.inscriptions_frais (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  frais_id uuid not null references public.frais(id),
  eleve_id uuid not null references public.eleves(id),
  du date not null,
  au date,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index inscriptions_frais_ecole on public.inscriptions_frais (ecole_id, frais_id);

create table public.frais_classes (
  ecole_id uuid not null references public.ecoles(id),
  frais_id uuid not null references public.frais(id) on delete cascade,
  classe_id uuid not null references public.classes(id),
  primary key (frais_id, classe_id)
);
create index frais_classes_ecole on public.frais_classes (ecole_id);

create table public.groupes_tarif (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  frais_id uuid not null references public.frais(id) on delete cascade,
  libelle text not null,
  montant bigint not null check (montant >= 0 and montant % 5 = 0),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index groupes_tarif_ecole on public.groupes_tarif (ecole_id, frais_id);

create table public.groupes_tarif_classes (
  ecole_id uuid not null references public.ecoles(id),
  groupe_id uuid not null references public.groupes_tarif(id) on delete cascade,
  frais_id uuid not null references public.frais(id) on delete cascade,
  classe_id uuid not null references public.classes(id),
  primary key (groupe_id, classe_id),
  unique (frais_id, classe_id)
);
create index groupes_tarif_classes_ecole on public.groupes_tarif_classes (ecole_id);

create table public.tranches (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  frais_id uuid not null references public.frais(id) on delete cascade,
  nom text not null,
  date_echeance date not null,
  part_pct numeric(5,2) check (part_pct > 0 and part_pct <= 100),
  ordre int not null,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index tranches_ecole on public.tranches (ecole_id, frais_id, ordre);

create table public.remises (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  eleve_id uuid not null references public.eleves(id),
  frais_id uuid not null references public.frais(id),
  type text not null check (type in ('pourcentage', 'montant')),
  valeur bigint not null check (valeur > 0),
  motif text,
  cree_par uuid not null references public.profils(id),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (eleve_id, frais_id),
  check ((type = 'pourcentage' and valeur between 1 and 100) or (type = 'montant' and valeur % 5 = 0))
);
create index remises_ecole on public.remises (ecole_id, eleve_id);

create table public.echeances (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  annee_id uuid not null references public.annees_scolaires(id),
  eleve_id uuid not null references public.eleves(id),
  frais_id uuid not null references public.frais(id),
  tranche_id uuid references public.tranches(id),
  libelle text not null,
  date_echeance date not null,
  montant_brut bigint not null check (montant_brut >= 0),
  montant_remise bigint not null default 0 check (montant_remise >= 0),
  montant_du bigint generated always as (montant_brut - montant_remise) stored,
  montant_paye bigint not null default 0 check (montant_paye >= 0),
  reste_du bigint generated always as (montant_brut - montant_remise - montant_paye) stored,
  annulee boolean not null default false,
  annulee_le timestamptz,
  annulee_motif text,
  regle_avant_clovi boolean not null default false,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  check (montant_remise <= montant_brut),
  check (montant_paye <= montant_brut - montant_remise)
);
create index echeances_date on public.echeances (ecole_id, date_echeance);
create index echeances_eleve on public.echeances (ecole_id, eleve_id);
create index echeances_frais on public.echeances (frais_id, tranche_id);

-- ---------------------------------------------------------------- §2.6 Paiements et reçus

create table public.paiements (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  famille_id uuid not null references public.familles(id),
  numero text not null,
  contact_id uuid references public.contacts(id),
  origine text not null check (origine in ('lien', 'manuel', 'direct')),
  mode text not null check (mode in ('mobile_money', 'virement', 'especes', 'autre', 'carte')),
  operateur text,
  telephone_payeur text,
  montant bigint not null check (montant > 0),
  statut text not null check (statut in ('en_attente', 'a_verifier', 'confirme', 'echoue', 'annule')),
  date_paiement timestamptz not null,
  transaction_id text unique,
  reference text,
  relance_id uuid,
  doublon boolean not null default false,
  doublon_decision text check (doublon_decision in ('rembourse', 'affecte_suivante')),
  confirme_le timestamptz, confirme_par uuid references public.profils(id),
  annule_le timestamptz, annule_par uuid references public.profils(id), annule_motif text,
  saisi_par uuid references public.profils(id),
  notes text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (ecole_id, numero)
);
create unique index paiements_reference on public.paiements (ecole_id, reference) where reference is not null;
create index paiements_ecole on public.paiements (ecole_id, date_paiement desc);
create index paiements_famille on public.paiements (ecole_id, famille_id);

create table public.tentatives_paiement (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  famille_id uuid not null references public.familles(id),
  transaction_id text not null unique,
  echeances jsonb not null,
  montant bigint not null check (montant > 0),
  statut text not null default 'creee' check (statut in ('creee', 'en_attente', 'acceptee', 'refusee', 'abandonnee')),
  url_paiement text,
  paiement_id uuid references public.paiements(id),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index tentatives_ecole on public.tentatives_paiement (ecole_id, famille_id);

create table public.affectations (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  paiement_id uuid not null references public.paiements(id),
  echeance_id uuid not null references public.echeances(id),
  montant bigint not null check (montant > 0),
  cree_le timestamptz not null default now(),
  unique (paiement_id, echeance_id)
);
create index affectations_ecole on public.affectations (ecole_id, echeance_id);

create table public.recus (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  numero text not null,
  paiement_id uuid not null unique references public.paiements(id),
  jeton text not null unique check (length(jeton) = 22),
  pdf_chemin text,
  statut_envoi text not null default 'non_envoye' check (statut_envoi in ('envoye', 'non_envoye')),
  envoye_le timestamptz,
  annule boolean not null default false,
  contenu jsonb not null,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (ecole_id, numero)
);

create table public.liens_paiement (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  famille_id uuid not null references public.familles(id),
  annee_id uuid not null references public.annees_scolaires(id),
  jeton text not null unique check (length(jeton) = 12),
  actif boolean not null default true,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create unique index liens_un_actif on public.liens_paiement (famille_id, annee_id) where actif;
create index liens_ecole on public.liens_paiement (ecole_id);

-- ---------------------------------------------------------------- §2.7 Relances et envois

create table public.frais_rappels (
  ecole_id uuid not null references public.ecoles(id),
  frais_id uuid not null references public.frais(id) on delete cascade,
  rappel_id uuid not null references public.rappels(id),
  primary key (frais_id, rappel_id)
);
create index frais_rappels_ecole on public.frais_rappels (ecole_id);

create table public.envois (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  rappel_id uuid not null references public.rappels(id),
  frais_id uuid not null references public.frais(id),
  libelle text not null,
  jour date not null,
  prevu_a timestamptz not null,
  mode text not null check (mode in ('manuel', 'automatique')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz,
  unique (rappel_id, frais_id, jour)
);
create index envois_ecole on public.envois (ecole_id, jour desc);

create table public.relances (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  famille_id uuid not null references public.familles(id),
  envoi_id uuid not null references public.envois(id),
  contact_id uuid references public.contacts(id),
  canal text not null check (canal in ('whatsapp', 'email')),
  statut text not null check (statut in ('prete', 'envoyee', 'passee', 'remplacee', 'inutile', 'programmee', 'recue', 'lue', 'echec')),
  raison text,
  texte text not null,
  montant bigint not null check (montant >= 0),
  prevue_a timestamptz not null,
  envoyee_le timestamptz, recue_le timestamptz, lue_le timestamptz, lien_ouvert_le timestamptz, payee_le timestamptz,
  envoyee_par uuid references public.profils(id),
  wa_message_id text,
  tentatives int not null default 0,
  relance_remplacee_par uuid references public.relances(id),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index relances_ecole on public.relances (ecole_id, prevue_a desc);
create index relances_famille on public.relances (ecole_id, famille_id);
alter table public.paiements add constraint paiements_relance_fk foreign key (relance_id) references public.relances(id);

create table public.relance_echeances (
  ecole_id uuid not null references public.ecoles(id),
  relance_id uuid not null references public.relances(id) on delete cascade,
  echeance_id uuid not null references public.echeances(id),
  montant bigint not null check (montant >= 0),
  primary key (relance_id, echeance_id)
);
create index relance_echeances_ecole on public.relance_echeances (ecole_id, echeance_id);

create table public.ouvertures_lien (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  lien_id uuid not null references public.liens_paiement(id),
  famille_id uuid not null references public.familles(id),
  relance_id uuid references public.relances(id),
  ouvert_le timestamptz not null default now()
);
create index ouvertures_ecole on public.ouvertures_lien (ecole_id, famille_id, ouvert_le desc);

create table public.file_envois (
  id uuid primary key default gen_random_uuid(),
  canal text not null check (canal in ('whatsapp', 'email', 'telegram', 'push')),
  ecole_id uuid references public.ecoles(id),
  destinataire text not null,
  contenu jsonb not null,
  objet_type text, objet_id uuid,
  statut text not null default 'a_envoyer' check (statut in ('a_envoyer', 'en_cours', 'envoye', 'echec')),
  essais int not null default 0,
  prochain_essai_le timestamptz not null default now(),
  erreur text,
  ref_externe text,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index file_envois_a_traiter on public.file_envois (prochain_essai_le) where statut = 'a_envoyer';

-- ---------------------------------------------------------------- §2.8 Imports, historique, journal, notifications

create table public.imports (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  cree_par uuid not null references public.profils(id),
  fichier_chemin text not null,
  nom_fichier text not null,
  nb_lignes int not null check (nb_lignes between 0 and 5000),
  correspondance jsonb not null default '{}'::jsonb,
  statut text not null default 'colonnes' check (statut in ('colonnes', 'verification', 'termine', 'abandonne')),
  resultat jsonb,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz
);
create index imports_ecole on public.imports (ecole_id, cree_le desc);

create table public.import_lignes (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  import_id uuid not null references public.imports(id) on delete cascade,
  numero int not null,
  donnees jsonb not null,
  etat text not null check (etat in ('pret', 'sans_contact', 'a_corriger', 'ignoree')),
  probleme text,
  reliquat bigint check (reliquat >= 0),
  reliquat_coche boolean not null default false
);
create index import_lignes_import on public.import_lignes (import_id, numero);

create table public.historique (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid not null references public.ecoles(id),
  famille_id uuid references public.familles(id),
  eleve_id uuid references public.eleves(id),
  paiement_id uuid references public.paiements(id),
  frais_id uuid references public.frais(id),
  type text not null,
  texte text not null,
  acteur_id uuid references public.profils(id),
  survenu_le timestamptz not null default now()
);
create index historique_ecole on public.historique (ecole_id, survenu_le desc);

create table public.journal (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid references public.ecoles(id),
  acteur_id uuid,
  assistance_id uuid references public.sessions_assistance(id),
  action text not null,
  objet_type text, objet_id uuid,
  avant jsonb, apres jsonb,
  ip text, navigateur text,
  cree_le timestamptz not null default now()
);
create index journal_ecole on public.journal (ecole_id, cree_le desc);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  ecole_id uuid references public.ecoles(id),
  user_id uuid references public.profils(id),
  type text not null check (type in ('paiement_recu', 'echec_envoi', 'invitation_acceptee', 'relances_pretes', 'reponse_support', 'paiement_double', 'paiement_a_verifier')),
  titre text not null,
  lien text not null,
  lue_le timestamptz,
  cree_le timestamptz not null default now()
);
create index notifications_ecole on public.notifications (ecole_id, cree_le desc);

create table public.webhooks_recus (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source in ('cinetpay', 'whatsapp')),
  contenu jsonb not null,
  recu_le timestamptz not null default now(),
  traite boolean not null default false,
  erreur text
);

create table public.compteurs (
  ecole_id uuid references public.ecoles(id),
  type text not null check (type in ('recu', 'paiement', 'matricule', 'facture', 'ticket')),
  annee int not null default 0,
  prochain int not null default 1 check (prochain >= 1),
  dernier_utilise int not null default 0
);
-- Clé (ecole_id, type, annee) : ecole_id peut être vide (série de la plateforme), d'où un index unique avec coalesce.
create unique index compteurs_cle on public.compteurs (coalesce(ecole_id, '00000000-0000-0000-0000-000000000000'::uuid), type, annee);

-- Déclencheurs modifie_le sur toutes les tables qui ont la colonne
do $$
declare t text;
begin
  for t in select table_name from information_schema.columns
           where table_schema = 'public' and column_name = 'modifie_le'
  loop
    execute format('create trigger %I before update on public.%I for each row execute function public.maj_modifie_le()', 'maj_' || t, t);
  end loop;
end $$;
