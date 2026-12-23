# Clovi : spécification technique (étape 6)

Version 5 du 18/12/2026 (version 4 du 18/12/2026, version 3 du 16/12/2026, version 2 du 16/12/2026, version 1 du 15/12/2026). Rédigée après le PRD du 15/12/2026, DESIGN.md et le prototype cliquable validé.

**Changements de la version 5 (partie administrateur complétée et revue globale du 18/12/2026, validés dans le prototype et le canvas)**
- **Accès à vie** : une seule option pour une école, « Donner l'accès à vie » (fiche école admin, Autres actions). On saisit le montant payé (**0 si l'accès est offert**), le mode et une note. Une facture unique « Accès à vie » est créée, déjà payée ; ensuite plus aucune facture ne part et l'école n'est jamais suspendue pour impayé. L'équipe peut retirer cet accès. Pastille verte « À vie » dans la liste des écoles et sur la fiche (§2.2 abonnements, §3.15, §8.12).
- **Identifiants légaux en liste libre** : plus de champs RCCM ou NIF figés, car les noms changent selon le pays (RCCM, NIF, IFU, NCC, NINEA…). L'école (Paramètres > École) et Clovi (Administration > Paramètres > Entreprise) ajoutent autant de lignes « nom + numéro » qu'il faut. Elles s'affichent sur les reçus des parents et sur les factures d'abonnement (§2.2, §2.3, §8.15).
- **Paramètres de l'administration** au modèle des Paramètres de l'école : menu principal réduit en icônes, menu des sections à côté. Sections : **Entreprise** (logo, nom, pays, ville, adresse, téléphone, e-mail de facturation, site, identifiants légaux), **Facturation** (préfixe et prochain numéro des factures, TVA, liaison CinetPay de Clovi, mention en bas de facture, « Voir une facture d'exemple »), **Équipes** (membres de l'équipe Clovi, accès par menu, « Ouvrir le compte d'une école »), **Notifications** (Telegram relié + tableau des événements par canal, e-mail ou Telegram). « Mon profil » et « Abonnement » ne sont plus dans ce menu : le profil s'ouvre depuis l'avatar en bas du menu (§2.2, §5.4, §8.16).
- **Documents PDF** dessinés : **reçu du parent** (A4, logo et identifiants de l'école, tableau élève/classe/désignation/montant, remise sur sa ligne, total, montant en lettres, situation après paiement, tampon PAYÉ, QR de vérification) et **facture d'abonnement** de Clovi à l'école, sur le modèle fourni par YAWO (FACTURE, « À l'ordre de » avec les identifiants de l'école, Réf/Date/Période/Échéance, tableau Désignation/Quantité/Prix unitaire/Total, Total HT, TVA, Total à payer, « Arrêtée la présente facture à la somme de… », pied avec l'entreprise et ses identifiants). Les parents reçoivent un reçu, jamais une facture (§8.15).
- **Historique de la fiche école [10.2]** façon Shopify : champ « Laisser un commentaire… » en haut (visible seulement par l'équipe Clovi), fil vertical à points, événements regroupés par jour, heure à droite (§2.2 `ecole_commentaires`, §7.3).
- **Interface** : cartes arrondies à **16 px** (au lieu de 24 px dans Rhea ; boutons et champs inchangés) ; le bouton « ⋯ » à côté des boutons principaux en haut des pages devient **« Autres actions ▾ »** (même menu). Les « ⋯ » des lignes de tableau restent (§7.1).
- **Revue globale (92 écrans)** : ligne Rapports dessinée dans Inviter un membre [2.4] ; aperçu du reçu [8.2] aligné sur le PDF ; données d'exemple de la famille Mensah alignées (règles du jeu de démo en §11.1 point 29).

**Changements de la version 4 (revue complète des maquettes du 18/12/2026, corrigées dans le canvas et le prototype)**
- Statut d'un élève = paiement seulement : À jour, Due, Partiellement payée, En retard (Archivé à part). « Sans contact » n'est plus un statut : c'est la mention orange « Aucun numéro » dans la colonne Contact et une vue « Sans contact ». « En pause » devient une petite icône à côté du nom. Les comptes « En retard » et « Parents en retard » comptent donc aussi les élèves sans contact (§3.9).
- « Dû à ce jour » (échéances arrivées et non payées) dans les listes et les chiffres du haut ; « Reste dû » (toute l'année) reste sur les fiches (§3.7).
- Libellés des rappels J-7, J-3, J0, J+7, J+15 partout, aussi dans les noms d'envoi (« J0, Scolarité tranche 2 » au lieu de « Jour J, … »).
- Résultats d'un envoi en manuel [7.3] : Parents, Envoyées, Lien ouvert, Payé, En attente. Pourcentages affichés en pastille à côté du nombre.
- Mise en route [1.1] et chargement [3.2] au modèle du nouvel accueil ; mode assistance [10.6] montré sur le nouvel accueil.
- Paiements : l'ancien écran « Vérifier un paiement direct » [6.4] est fusionné dans [6.2 bis] (« Vérifier » ouvre le détail) ; nouvelle variante [6.3 auto] ; le texte d'aide sur le reçu dépend du mode d'envoi.
- Page parent : l'échec [9.4] n'a plus que « Réessayer » (l'agrégateur propose déjà tous les moyens).
- Abonnement : « Prochaine facture », aucun moyen de paiement enregistré, numéros FAC-2026-NNNN côté école et côté admin ; « Aucune formule choisie » remplace « Sans carte ».
- Libellés unifiés : « Ce mois-ci », « Espèces », « Payé après relance », « fiche du parent ». Texte de confirmation : « Un reçu vous sera envoyé après le paiement. »
- Écrans à dessiner ajoutés (§11.2) : page parent « Paiement en cours de confirmation » et « Lien plus valable ». Jeu de démo unique et cohérent à l'étape 2.

**Changements de la version 3 (validés dans le prototype le 16/12/2026)**
- Accueil de l'école refait façon Shopify (§3.14, §8.8, étape 11) : bandeau du haut sans cartes (période, 4 chiffres Encaissé, Recouvrement, Reste à encaisser, En retard, et « Compte actif »), « Bonjour {prénom} ! », actions du jour en pastilles (3 au plus + « +N »), un grand graphique de l'encaissé, 3 cartes (Prochaines échéances, Derniers paiements, Parents en retard).
- Vocabulaire : le mot « famille » n'apparaît plus dans l'interface. On dit **parent** (celui qui paie, qu'on relance, qui est en retard). La fiche [4.7] devient la **fiche parent** ; le bloc « Famille » de la fiche élève devient « Frères et sœurs ». En base, la table garde le nom `familles` (regroupement des enfants d'un même parent), comme le permet le principe 12.

**Changements de la version 2 (validés dans le prototype le 16/12/2026)**
- Rappels : 5 rappels fixes par école (pas d'ajout ni de suppression), chacun activable, réglé par un moment (avant l'échéance, le jour même, après) + un nombre de jours + une heure. Libellés J-x calculés partout (J-7, J0, J+7…). Le « dernier rappel de fin de mois » devient J+15 par défaut.
- Textes des messages imposés : écrits par Clovi, 3 versions par moment (avant, jour de l'échéance, après) et 3 pour la confirmation de paiement. L'école choisit seulement la version. Plus d'éditeur libre, plus de limite de 500 caractères, plus de « Texte d'origine », plus de modèles WhatsApp propres à chaque école.
- Mode manuel : rappel « Connectez le WhatsApp de l'école sur cet ordinateur » dans Paramètres > Relances et dans la fenêtre Envoyer les relances.
- Interface : style shadcn **Rhea** (champs blancs à contour fin) ; défilement façon Shopify (grand titre qui défile, barre compacte collée en haut) ; indigo réservé à la sélection et aux actions, gris pour ce qui est passif.

Cette spec est écrite pour l'outil de développement (Claude Code). Elle lui évite de deviner : chaque table, chaque calcul, chaque règle et chaque droit y est écrit. Elle sera copiée dans le projet sous `docs/SPEC.md`.

**Sources, par ordre de priorité en cas de doute**
1. Les décisions écrites dans cette spec (dont la partie 11, points tranchés pendant la rédaction).
2. Le prototype cliquable validé : https://claude.ai/artifact/RFb7LW8HeCJwdKYxUVs2oM (copie locale dans `ENCASIO/prototype`).
3. Le PRD : `03-prd.md` (numéros d'écrans entre crochets, ex. [4.3]).
4. La charte : `DESIGN.md`.

**Sommaire**
0. Principes à respecter partout
1. Outils (stack technique)
2. Base de données (tables, champs, relations, schéma)
3. Formules et règles de calcul
4. Règles de validation et messages
5. Droits par rôle
6. Numérotation et formats
7. Thème et composants
8. Moteur des relances, des paiements et des envois
9. Sécurité
10. Étapes de construction et prompts prêts à copier
11. Points tranchés pendant la rédaction et écarts avec les maquettes
12. Vérification : chaque écran et chaque règle du PRD ont leur place

---

## 0. Principes à respecter partout

1. **Clovi ne touche jamais l'argent.** L'argent va du parent au compte marchand de l'école chez l'agrégateur. Clovi reçoit seulement la confirmation, vérifie, coche et fait le reçu.
2. **Une école = un espace isolé.** Toute ligne de données d'école porte `ecole_id`. Aucune requête ne peut lire ou écrire les données d'une autre école (règles RLS de Postgres, partie 5).
3. **L'argent se calcule dans la base, en une seule transaction.** Paiements, affectations, numéros de reçus, annulations : fonctions SQL appelées par le serveur, jamais calculs dans le navigateur.
4. **Montants en FCFA entiers** (type `bigint`), jamais de décimales, jamais de `float`.
5. **Dates et heures dans le fuseau du pays de l'école.** Stockage en `timestamptz` (UTC) ; « aujourd'hui » se calcule toujours avec le fuseau de l'école.
6. **Tout réglage est modifiable par l'école.** Les valeurs par défaut sont des propositions.
7. **Un message WhatsApp par parent et par jour**, qui liste tous ses enfants et tous ses frais concernés.
13. **Vocabulaire de l'interface : « parent », jamais « famille ».** Exemples : « 64 parents », « Parents en retard », « Fiche parent », « Ce numéro appartient à Kodjovi Mensah. ». La table `familles` et les noms de code (`famille_id`, `v_familles`) restent tels quels : ils ne s'affichent jamais.
8. **Rien n'est effacé en silence.** Toute action humaine sur l'argent, les élèves, les frais, les relances et les réglages est écrite dans le journal (mode assistance compris).
9. **Interface** : shadcn/ui sur Base UI, style rhea (champs blancs à contour, §7.1), composants partagés, variables du thème. Aucune couleur, police ou taille écrite en dur dans un écran.
10. **Le nom de l'appli n'apparaît jamais dans les libellés de l'interface** (« Équipes », pas « Équipe Clovi »). Exceptions déjà validées : « Émis avec Clovi » en pied de reçu, l'adresse du lien de paiement.
11. **Pas de point médian « · » ni de tiret long dans les textes visibles.** Valeur vide : tiret court gris « - » venant d'une seule constante.
12. **Le moteur est séparé de l'habillage école.** Le code des calculs, relances, paiements, envois et intégrations vit dans `src/moteur/` et n'emploie aucun mot propre à l'école dans ses noms de fonctions (payeur, dette, rappel, paiement). Les libellés et écrans « école » vivent dans `src/app/` et `src/secteur-ecole/`. Les tables restent nommées avec le vocabulaire de l'école en première version.

---

## 1. Outils (stack technique)

| Sujet | Choix | Pourquoi |
|---|---|---|
| Cadre web | **Next.js 16** (App Router, TypeScript strict), dernière version corrective installée | Une seule base de code pour l'appli école, la page parent, l'administration et les tâches serveur |
| Gestionnaire de paquets | pnpm | Recommandé par shadcn |
| Base de données | **Supabase** Postgres (extensions : `pg_cron`, `pg_net`, `pg_trgm`, `unaccent`, `supabase_vault`) | Décidé dans le PRD |
| Connexion | Supabase Auth, e-mail + mot de passe, paquet `@supabase/ssr` (cookies) | Lien de réinitialisation valable 1 h (réglage « Email OTP expiration » = 3600 s) |
| Fichiers | Supabase Storage, 2 espaces (partie 9) | Images publiques en lecture seule, le reste privé |
| Hébergement | **Vercel**, région des fonctions `cdg1` (Paris) | Proche de la base |
| Région de la base | Supabase `eu-west-3` (Paris) | La plus proche de l'Afrique de l'Ouest parmi les régions proposées |
| Tâches planifiées | **Supabase Cron** (`pg_cron` + `pg_net`) qui appelle des routes serveur Next.js `/api/taches/*` protégées par un secret | Tout le code reste dans un seul projet |
| E-mails | **Resend**, domaine d'envoi `clovi.online` ; aussi branché comme SMTP de Supabase Auth | Invitations, réinitialisation, e-mail du matin, réponses du support, relance par e-mail |
| WhatsApp, mode automatique | **WhatsApp Cloud API** de Meta (Graph API, dernière version stable au moment du développement), numéro vérifié de Clovi | Seule voie officielle |
| WhatsApp, mode manuel | Lien `https://wa.me/<numéro>?text=<message encodé>` | Aucun compte Meta nécessaire |
| Agrégateur (première version) | **CinetPay** API Checkout v2, derrière une interface commune `Agregateur` (PayDunya, FedaPay, Kkiapay ensuite) | Déjà utilisé par YAWO |
| Notifications support | Bot Telegram (Bot API, `sendMessage`) | Gratuit |
| Notifications téléphone | Web Push (paquet `web-push`, clés VAPID) + appli installable (manifeste Next.js) | « téléphone si l'appli est installée » |
| Interface | **shadcn/ui** sur **Base UI**, style **rhea** (champs ramenés en fond blanc à contour fin, §7.1), Tailwind CSS v4, icônes **lucide-react**, police **Geist** et **Geist Mono** | Décidé à l'étape 4 |
| Formulaires | formulaires natifs React (`useActionState`) + actions serveur + `zod`, avec les composants `Field` de shadcn | Messages d'erreur sous le champ |
| Tableaux | TanStack Table (modèle « data table » de shadcn) | Tri, sélection, pagination |
| Graphiques | composant `Chart` de shadcn (Recharts) | Charte unique |
| Dates | `date-fns` + `@date-fns/tz` | Fuseau de l'école |
| Téléphones | `libphonenumber-js` | Indicatif du pays, format E.164 |
| Excel et CSV | SheetJS (paquet installé depuis le site officiel `cdn.sheetjs.com`, pas l'ancien paquet npm) | Lecture .xlsx, .xls, .csv ; export .xlsx |
| PDF | `@react-pdf/renderer` côté serveur (route Node) | Reçus, factures, relevés, rapports |
| Images | `file-type` (type réel par le contenu) + `sharp` (ré-encodage) | Règle de sécurité des images |
| Tests | Vitest (formules, rendu des messages, numérotation) ; Playwright (parcours du PRD) | Tests contre les critères du PRD |
| Suivi des erreurs | Sentry (offre gratuite) | Voir les erreurs en production |

**Initialisation** (étape 1 de construction) :
```bash
pnpm dlx shadcn@latest init --base base --preset rhea --template next
pnpm dlx skills add shadcn/ui
```

**Deux environnements**, comme le veut la procédure (étape 10) :
- **Démo** : un projet Supabase « clovi-demo », les déploiements de prévisualisation Vercel, CinetPay en mode test, WhatsApp en numéro de test Meta.
- **Production** : un projet Supabase « clovi-prod » (offre Pro : sauvegardes quotidiennes), le domaine `clovi.online`.
- Les changements de base passent par des migrations SQL versionnées (`supabase/migrations/`), jamais par des clics dans le tableau de bord.

**Variables d'environnement** (dans Vercel, côté serveur seulement, jamais préfixées `NEXT_PUBLIC_` sauf mention) :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Accès public de Supabase (protégé par RLS) |
| `SUPABASE_SECRET_KEY` | Clé serveur (contourne RLS) : utilisée seulement dans `src/server/` |
| `TACHES_SECRET` | Secret partagé entre Supabase Cron et les routes `/api/taches/*` |
| `RESEND_API_KEY`, `EMAIL_EXPEDITEUR` | E-mails |
| `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_WABA_ID`, `WHATSAPP_APP_SECRET`, `WHATSAPP_VERIFY_TOKEN` | WhatsApp Cloud API et vérification des webhooks |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Bot du support |
| `VAPID_PUBLIC_KEY` (aussi en `NEXT_PUBLIC_`), `VAPID_PRIVATE_KEY` | Web Push |
| `CINETPAY_CLOVI_SITE_ID`, `CINETPAY_CLOVI_APIKEY`, `CINETPAY_CLOVI_SECRET` | Compte marchand de Clovi, pour les abonnements des écoles |
| `SENTRY_DSN` | Erreurs |

Les clés des comptes marchands **des écoles** ne sont pas des variables d'environnement : elles sont chiffrées dans Supabase Vault (partie 9).

**Arborescence du projet**
```
src/
  app/
    (auth)/connexion, inscription, mot-de-passe-oublie, reinitialiser, invitation/[jeton]
    (ecole)/[ecole]/accueil, eleves, eleves/[id], parents/[id], frais, frais/[id],
                    paiements, paiements/[id], relances, relances/[fraisId], relances/envoi/[envoiId],
                    relances/aujourdhui, recus, rapports, rapports/[rapport], parametres/[section], aide, aide/[id]
    (admin)/admin/accueil, ecoles, ecoles/[id], formules, factures, support, support/[id], parametres/[section]
    p/[jeton]            page de paiement du parent (publique)
    r/[jeton]            reçu PDF (public, jeton non devinable)
    api/webhooks/cinetpay, api/webhooks/whatsapp, api/taches/*
  components/ui/         composants shadcn (ajoutés avec shadcn add, jamais copiés à la main)
  components/produit/    composants produit construits à partir des composants shadcn (partie 7)
  moteur/                calculs, relances, paiements, envois, agrégateurs, rendu des messages (sans mot « école »)
  secteur-ecole/         libellés, statuts affichés, balises des messages
  server/                accès base côté serveur, actions serveur, clé secrète
  lib/format.ts          SEUL fichier de formatage (montants, dates, téléphones, numéros)
  lib/constantes.ts      tiret vide « - », limites (5 rappels, 1 à 60 jours, 5 000 lignes, 2 Mo…)
supabase/migrations/     schéma SQL versionné
docs/SPEC.md, docs/REGLES-DESIGN.md, DESIGN.md, CLAUDE.md
```

**Adresses (URL)**
- Appli école : `/<slug-école>/…` (ex. `/les-etoiles/eleves`). Le slug identifie l'école courante, ce qui permet plusieurs onglets sur plusieurs écoles. « Changer d'école » mène au même écran dans l'autre école.
- Administration : `/admin/…`, réservée à l'équipe.
- Parent : `/p/<jeton>` (lien de paiement de la famille) ; reçu : `/r/<jeton>`.
- Aucune donnée personnelle dans une adresse, seulement des identifiants ou des jetons.

---

## 2. Base de données

### 2.1 Conventions
- Clé primaire `id uuid default gen_random_uuid()` partout, sauf mention.
- `cree_le timestamptz not null default now()`, `modifie_le timestamptz` (mis à jour par un déclencheur) sur chaque table métier.
- Montants : `bigint`, en FCFA, `check (montant >= 0)`.
- Textes à choix : type `text` avec `check (… in (…))` (plus simple à faire évoluer qu'un type enum).
- Toute table d'école porte `ecole_id uuid not null references ecoles(id)` et un index qui commence par `ecole_id`.
- Suppression : `on delete restrict` par défaut ; les suppressions passent par des fonctions qui vérifient les règles (partie 4).
- « Obl. » = obligatoire (`not null`).

### 2.2 Plateforme et équipe Clovi

**profils** : une ligne par personne qui se connecte (clé = `auth.users.id`).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| id | uuid | oui | = auth.users.id |
| prenom, nom | text | oui | |
| telephone | text | non | E.164 |
| email | text | oui | copie de auth.users, pour l'affichage |
| photo_chemin | text | non | chemin dans l'espace `images-publiques` |
| ecole_courante_id | uuid | non | dernière école ouverte |

**equipe** : membres de l'équipe Clovi (accès à `/admin`), écran Administration > Paramètres > Équipes.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| id | uuid | oui | clé primaire |
| user_id | uuid | non | → profils ; vide tant que l'invitation n'est pas acceptée |
| email | text | oui | unique |
| role | text | oui | `proprietaire` (un seul, tous les droits, seul à voir Paramètres) / `membre` |
| acces | jsonb | oui | pour un membre, par menu : `{ "accueil": "voir", "ecoles": "modifier", "formules": "aucun", "factures": "voir", "support": "modifier" }` (`aucun` / `voir` / `modifier`) ; ignoré pour le propriétaire |
| peut_assister | boolean | oui | « Ouvrir le compte d'une école » (mode assistance), défaut false |
| statut | text | oui | `invite` / `actif` / `desactive` |
| invite_le | timestamptz | non | invitation par e-mail valable 7 jours |
| notifications | jsonb | oui | par événement et par canal, ex. `{ "facture_payee": { "email": true, "telegram": false } }` ; événements : nouvelle_ecole, facture_payee, facture_en_retard, ecole_suspendue, fin_essai, nouveau_ticket, reponse_ecole, resume_semaine (e-mail seulement, lundi 8 h) |
| telegram_chat_id | text | non | rempli quand la personne relie son compte Telegram au bot de Clovi (« Relier » puis « Envoyer un test », « Délier ») |

**reglages_plateforme** : une seule ligne.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| duree_essai_jours | int | oui | défaut 30 (à confirmer, PRD §10) |
| delai_suspension_jours | int | oui | jours après l'échéance d'une facture impayée avant suspension, défaut 15 |
| paiement_mobile_money_actif, paiement_carte_actif | boolean | oui | |
| entreprise_nom, entreprise_pays, entreprise_ville, entreprise_adresse, entreprise_telephone, entreprise_email_facturation, entreprise_site | text | non | Paramètres > Entreprise [10.5] |
| entreprise_logo_chemin | text | non | logo des factures (mêmes règles que les images, §9.2) |
| identifiants_legaux | jsonb | oui | liste libre `[{ "nom": "RCCM", "numero": "TG-LOM 2026 B 00123" }, { "nom": "NIF", "numero": "1000123456" }]`, défaut `[]` ; nom 30 caractères, numéro 60 caractères, 6 lignes au plus |
| facture_prefixe | text | oui | défaut « FAC » ; le prochain numéro est dans `compteurs` (repart à 0001 chaque 1er janvier) |
| tva_taux | numeric(5,2) | oui | défaut 0 ; 0 = la facture affiche « TVA (0 %) : 0 » |
| facture_mention | text | non | mention en bas de facture, ex. « Merci pour votre confiance. » |

**formules**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| nom | text | oui | Essentiel, Croissance, Pro, Sur mesure |
| eleves_min, eleves_max | int | oui / non | max vide = sans limite |
| prix_mensuel | bigint | non | vide = « Sur devis » |
| ordre | int | oui | |
| actif | boolean | oui | |
Règle : les tranches d'élèves ne se chevauchent pas et ne laissent pas de trou.

**abonnements** : un par école.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | unique |
| formule_id | uuid | oui | → formules |
| prix_mensuel | bigint | oui | prix appliqué (copie, modifiable pour « Sur mesure ») |
| remise_pct | int | non | remise accordée par l'équipe |
| periodicite | text | oui | `mensuel` (défaut, comme les maquettes) / `trimestriel` / `annuel` |
| fin_essai_le | date | non | |
| prochaine_facture_le | date | non | vide si accès à vie |
| acces_a_vie | boolean | oui | défaut false ; vrai = plus aucune facture, jamais de suspension pour impayé |
| acces_a_vie_le | date | non | |
| acces_a_vie_montant | bigint | non | montant payé, 0 si offert |
| acces_a_vie_note | text | non | ex. « Accord signé le 18/12/2026 » |
Pas de moyen de paiement enregistré : chaque facture se paie par son lien (§8.12).

**factures** (de Clovi aux écoles)
| Champ | Type | Obl. | Note |
|---|---|---|---|
| numero | text | oui | unique, ex. FAC-2026-0047 (partie 6) |
| ecole_id | uuid | oui | |
| type | text | oui | `abonnement` / `acces_a_vie` |
| libelle | text | oui | ex. « Abonnement Clovi, formule Croissance (201 à 500 élèves), décembre 2026 » ou « Accès à vie » |
| periode_debut, periode_fin | date | non | vides pour l'accès à vie |
| quantite | int | oui | défaut 1 |
| prix_unitaire | bigint | oui | |
| montant_ht | bigint | oui | quantité × prix unitaire |
| tva_taux | numeric(5,2) | oui | copie du réglage à l'émission |
| tva_montant | bigint | oui | arrondi au franc |
| montant | bigint | oui | total à payer = HT + TVA |
| client | jsonb | oui | copie à l'émission : nom, adresse, ville, pays et identifiants légaux de l'école (la facture ne change plus si l'école modifie ses réglages) |
| entreprise | jsonb | oui | copie à l'émission des infos Entreprise et identifiants de Clovi |
| statut | text | oui | `en_attente` / `payee` / `en_retard` / `annulee` |
| emise_le, echeance_le | date | oui | échéance = émise + delai (réglage) |
| payee_le | timestamptz | non | |
| mode | text | non | `mobile_money` / `carte` / `virement` / `especes` / `autre` (les trois derniers saisis par l'équipe, ex. accès à vie) |
| reference | text | non | référence saisie par l'équipe (virement…) |
| transaction_id | text | non | unique, chez l'agrégateur de Clovi |
| jeton_paiement | text | oui | lien de paiement de la facture, 22 caractères |
| pdf_chemin | text | non | |

**ecole_commentaires** : commentaires de l'équipe Clovi dans l'historique de la fiche école [10.2]. Jamais visibles par l'école.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| auteur_id | uuid | oui | → equipe |
| texte | text | oui | 2 000 caractères au plus |
| piece_chemin | text | non | pièce jointe (espace privé `documents`) |
| cree_le | timestamptz | oui | |
L'historique de [10.2] mélange, par date : ces commentaires, les événements de la plateforme (création, formule, factures, paiements de factures, suspension, accès à vie, imports) et les actions faites en mode assistance (journal avec `assistance_id`).

**sessions_assistance**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| equipe_user_id | uuid | oui | |
| ecole_id | uuid | oui | |
| debut | timestamptz | oui | |
| fin | timestamptz | non | vide = en cours ; fermée d'office après 2 h |

**tickets** et **ticket_messages** (Aide et Support, PRD §6.14)
| Champ (tickets) | Type | Obl. | Note |
|---|---|---|---|
| numero | int | oui | unique sur la plateforme (#24) |
| ecole_id, auteur_id | uuid | oui | |
| type | text | oui | `bug` / `question` / `suggestion` |
| titre | text | oui | tiré des 60 premiers caractères de la description, modifiable par l'équipe |
| description | text | oui | |
| statut | text | oui | `nouveau` / `en_cours` / `resolu` |
| contexte | jsonb | oui | page, navigateur, appareil, utilisateur, école, date (joint automatiquement) |
| capture_chemin | text | non | |
| ferme_le | timestamptz | non | |

| Champ (ticket_messages) | Type | Obl. | Note |
|---|---|---|---|
| ticket_id, auteur_id | uuid | oui | |
| de_l_equipe | boolean | oui | |
| texte | text | oui | |
| piece_chemin | text | non | |

### 2.3 École, membres, réglages

**ecoles**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| nom | text | oui | |
| slug | text | oui | unique, pour l'adresse |
| logo_chemin | text | non | |
| pays | text | oui | code ISO (TG, BJ, CI, SN, BF, ML, NE, GW) |
| indicatif | text | oui | ex. +228, déduit du pays |
| devise | text | oui | `XOF` en première version |
| fuseau | text | oui | déduit du pays, ex. Africa/Lome |
| ville, adresse | text | non | |
| contact_civilite, contact_nom, contact_fonction, contact_telephone | text | oui | contact affiché aux parents dans chaque message |
| identifiants_legaux | jsonb | oui | liste libre `[{ "nom": "RCCM", "numero": "TG-LOM 2019 B 01234" }]`, défaut `[]`, facultatif ; mêmes limites que pour Clovi (§2.2) ; affichés sur les reçus et sur les factures d'abonnement |
| statut | text | oui | `essai` / `active` / `lecture_seule` / `suspendue` / `fermee` |
| fermeture_demandee_le | timestamptz | non | « Fermer le compte » : données supprimées 30 jours après |
| lecture_seule_depuis | date | non | données supprimées 12 mois après |
| mode_envoi | text | oui | `manuel` (défaut) / `automatique` |
| envois_suspendus | boolean | oui | bouton « Suspendre les envois » |
| reessayer_echec | boolean | oui | défaut true |
| prevenir_echecs | boolean | oui | défaut true |
| jours_envoi | int[] | oui | 1 = lundi … 7 = dimanche ; défaut les 7 |
| version_confirmation | int | oui | 1, 2 ou 3 (défaut 1) : version du texte de confirmation de paiement choisie dans Modèles de messages [2.6] |
| payer_enfant_par_enfant | boolean | oui | défaut true |
| recu_prefixe | text | oui | défaut « REC » |
| consentement_parents | boolean | oui | l'école confirme que les parents acceptent ses messages WhatsApp (obligatoire avant le mode automatique) |
| notes_internes | text | non | notes de l'équipe Clovi (fiche école admin) |

**membres** : lien entre une personne et une école.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| user_id | uuid | non | vide tant que l'invitation n'est pas acceptée |
| email | text | oui | unique par école |
| role | text | oui | `administrateur` / `membre` |
| acces | jsonb | oui | pour un membre : `{ "accueil": "voir", "eleves": "modifier", "frais": "aucun", "paiements": "modifier", "relances": "modifier", "recus": "voir", "rapports": "voir" }` ; ignoré pour un administrateur |
| statut | text | oui | `invite` / `actif` / `desactive` |
| invitation_jeton_hash | text | non | empreinte SHA-256 du jeton envoyé par e-mail |
| invitation_expire_le | timestamptz | non | 7 jours |
| invite_par | uuid | non | |
Contrainte : au plus 2 lignes `role = administrateur` et `statut <> desactive` par école (déclencheur).

**comptes_marchands**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | un compte actif par école |
| agregateur | text | oui | `cinetpay` / `paydunya` / `fedapay` / `kkiapay` |
| identifiant_site | text | oui | |
| identifiant_affiche | text | oui | masqué, ex. « 5864 ••• 221 » |
| cle_api_secret_id | uuid | oui | référence vers Supabase Vault (la clé n'est jamais dans une table lisible) |
| cle_hmac_secret_id | uuid | non | clé de signature des notifications, dans Vault |
| statut | text | oui | `relie` / `delie` / `erreur` |
| relie_le | timestamptz | non | |

Modes de paiement acceptés par l'école (écran [2.7]) : colonne `ecoles.modes_acceptes text[]`, défaut `{mobile_money,virement,especes,autre}`.

**annees_scolaires**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| nom | text | oui | ex. 2026-2027 |
| debut, fin | date | oui | |
| statut | text | oui | `ouverte` / `cloturee` ; une seule ouverte par école |

**cycles**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| nom | text | oui | Maternelle, Primaire, Collège, Lycée (modifiables) |
| couleur | text | oui | variable du thème (`--cycle-1` à `--cycle-4`) |
| ordre | int | oui | |

**classes**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, annee_id, cycle_id | uuid | oui | |
| niveau | text | oui | ex. CM1 (sert au tarif « Par niveau ») |
| nom | text | oui | ex. CM1 A ; unique par année |
| ordre | int | oui | sert au passage en classe supérieure |
| classe_suivante_id | uuid | non | pour le passage à l'année suivante |

**pauses_ecole** : « Suspendre pendant les vacances ».
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| du, au | date | oui | aucune relance préparée sur ces dates |

**rappels** : réglés une fois dans Paramètres > Relances. **Exactement 5 par école**, créés avec l'école, jamais ajoutés ni supprimés (on les coupe avec `actif`).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| ordre | int | oui | 1 à 5, unique par école ; le nom affiché en découle : « 1er rappel », « 2e rappel »… « 5e rappel » |
| moment | text | oui | `avant` / `jour_meme` / `apres` |
| jours | int | non | obligatoire pour `avant` et `apres` (1 à 60) ; vide pour `jour_meme` |
| heure | time | oui | |
| version | int | oui | 1, 2 ou 3 : version du texte Clovi choisie pour ce rappel (le texte dépend du moment, voir `textes_clovi`) |
| actif | boolean | oui | |
| priorite | int | oui | calculée : apres 3, jour_meme 2, avant 1 |

Valeurs créées avec l'école (toutes actives) : 1er rappel J-7 08:00 version 1, 2e rappel J-3 08:00 version 2, 3e rappel J0 07:30 version 1, 4e rappel J+7 09:00 version 1, 5e rappel J+15 09:00 version 2.

**Libellé d'un rappel** (fonction unique `libelleRappel()` dans `src/secteur-ecole/rappels.ts`) : `J-<jours>` avant, `J0` le jour même, `J+<jours>` après. Il n'est **jamais enregistré en texte** : chaque écran (file d'envoi, historique, fiches, rapports, notifications, recherche) le calcule depuis le réglage actuel du rappel, donc il suit toute modification. Phrase longue (même fonction) : « 7 jours avant l'échéance », « Le jour de l'échéance », « 7 jours après l'échéance » (« 1 jour » au singulier).

**textes_clovi** : table de la **plateforme** (sans `ecole_id`), lisible par toutes les écoles, modifiable seulement par l'équipe Clovi. Ce sont les seuls textes de relance et de confirmation.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| moment | text | oui | `avant` / `jour_meme` / `apres` / `confirmation` |
| version | int | oui | 1 à 3 ; unique (moment, version) |
| nom | text | oui | ex. « Courte », « Chaleureuse », « Détaillée », « Compréhensive » |
| texte | text | oui | avec les balises de la §8.5 ; jamais modifiable par une école |
| meta_modele_id | uuid | non | → modeles_meta (mode automatique) |
| actif | boolean | oui | |

Textes de départ : ceux du prototype validé (12 textes : 3 avant, 3 jour de l'échéance, 3 après, 3 confirmation), repris mot pour mot dans `supabase/seed/textes_clovi.sql`.

**modeles_meta** : modèles déclarés chez WhatsApp pour le mode automatique (partie 8.6), un par texte Clovi.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| nom_meta | text | oui | unique, ex. `rappel_a1b2c3_v2` |
| corps | text | oui | texte avec `{{1}}`, `{{2}}`… |
| parametres | jsonb | oui | ordre des balises |
| statut | text | oui | `en_revue` / `approuve` / `refuse` / `desactive` |
| raison_refus | text | non | |

**abonnements_push** : `user_id`, `ecole_id`, `endpoint`, `cle_p256dh`, `cle_auth`.

### 2.4 Élèves et familles (« parents » dans l'interface)

**familles**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| nom | text | oui | nom de famille, interne (l'interface affiche toujours le nom du contact principal, ex. « Kodjovi Mensah ») |
| pause_du, pause_au | date | non | pause des relances ; `pause_au` vide + `pause_sans_fin` = sans fin |
| pause_sans_fin | boolean | oui | |
| pause_motif | text | non | |
| ne_plus_relancer | boolean | oui | |
| ne_plus_relancer_motif | text | non | |
| notes | text | non | |

**contacts**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, famille_id | uuid | oui | |
| role | text | oui | `principal` (reçoit les relances, un seul par famille) / `autre` |
| lien | text | oui | `pere` / `mere` / `tuteur` / `autre` |
| civilite | text | oui | `M.` / `Mme` |
| prenom | text | non | |
| nom | text | non | si vide, les messages utilisent « Monsieur » ou « Madame » |
| whatsapp | text | non | E.164 ; unique par école pour `role = principal` (c'est ce qui forme la famille) |
| email | text | non | utilisé seulement si pas de WhatsApp |
| sans_whatsapp | boolean | oui | mis à true par un échec « numéro sans WhatsApp » |

**eleves**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| famille_id | uuid | non | vide = sans contact (mention « Aucun numéro », vue Sans contact) |
| prenom, nom | text | oui | |
| matricule | text | non | unique par école ; généré `MAT-0142` si vide |
| statut | text | oui | `actif` / `archive` |
| archive_le, archive_motif | | non | départ de l'élève |
| notes | text | non | |

**inscriptions** : un élève dans une classe pour une année.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, eleve_id, annee_id, classe_id | uuid | oui | unique (eleve_id, annee_id) |
| inscrit_le | date | oui | |
| sorti_le | date | non | |

**inscriptions_frais** : élèves inscrits à un frais « élèves inscrits seulement » (cantine, transport).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, frais_id, eleve_id | uuid | oui | |
| du | date | oui | les échéances commencent au mois de cette date |
| au | date | non | |

### 2.5 Frais, échéances, remises

**frais**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, annee_id | uuid | oui | |
| nom | text | oui | ex. « Scolarité 2026-2027 » |
| type | text | oui | `scolarite` / `inscription` / `cantine` / `transport` / `autre` / `reliquat` |
| qui_paie | text | oui | `toutes` / `certaines` / `inscrits` |
| rythme | text | oui | `une_fois` / `tranches` / `mensuel` |
| tarif | text | oui | `unique` / `cycle` / `niveau` / `classe` |
| jour_mensuel | int | non | 1 à 31, obligatoire si mensuel |
| statut | text | oui | `actif` / `archive` |
| relances_statut | text | oui | `aucune` / `active` / `pause` |
| notes | text | non | |
Pour `rythme = mensuel`, le montant saisi est le montant **par mois**. Pour `tranches`, c'est le montant **de l'année**, réparti. Pour `une_fois`, c'est le montant total.

**frais_classes** : classes concernées quand `qui_paie = certaines` (`frais_id`, `classe_id`).

**groupes_tarif** : un montant pour un groupe de classes (étape 2 de la création).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| frais_id | uuid | oui | |
| libelle | text | oui | ex. « CP1 à CM2 » (calculé) |
| montant | bigint | oui | multiple de 5 |
**groupes_tarif_classes** : (`groupe_id`, `classe_id`), unique par (`frais_id`, `classe_id`) : une classe a un seul montant.

**tranches**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| frais_id | uuid | oui | |
| nom | text | oui | ex. « Tranche 1 » ; pour le mensuel « janvier » |
| date_echeance | date | oui | pour le mensuel, calculée (règle 3.6) |
| part_pct | numeric(5,2) | non | tranches : la somme fait 100 |
| ordre | int | oui | |

**remises**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, eleve_id, frais_id | uuid | oui | une remise active par (élève, frais) |
| type | text | oui | `pourcentage` / `montant` |
| valeur | bigint | oui | % (1 à 100) ou FCFA (multiple de 5) |
| motif | text | non | ex. « Fratrie » |
| cree_par | uuid | oui | |

**echeances** : l'objet que tout le monde consulte.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, annee_id, eleve_id, frais_id | uuid | oui | |
| tranche_id | uuid | non | vide pour un reliquat |
| libelle | text | oui | ex. « Scolarité, tranche 2 », « Cantine, janvier », « Reliquat 2025-2026 » |
| date_echeance | date | oui | |
| montant_brut | bigint | oui | avant remise |
| montant_remise | bigint | oui | défaut 0 |
| montant_du | bigint | oui | colonne générée = brut - remise |
| montant_paye | bigint | oui | tenu à jour par la base : somme des affectations des paiements **confirmés** |
| reste_du | bigint | oui | colonne générée = montant_du - montant_paye |
| annulee | boolean | oui | |
| annulee_le, annulee_motif | | non | départ, frais retiré |
| regle_avant_clovi | boolean | oui | échéance passée déjà réglée avant l'arrivée de l'école sur Clovi (partie 11) |
Index : (ecole_id, date_echeance), (ecole_id, eleve_id), (frais_id, tranche_id).
Le **statut** n'est pas stocké : il est calculé par la vue `v_echeances` (règle 3.8), car il dépend du jour.

### 2.6 Paiements et reçus

**tentatives_paiement** : chaque clic du parent sur « Payer » (page de paiement).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, famille_id | uuid | oui | |
| transaction_id | text | oui | unique, créé par Clovi, envoyé à l'agrégateur |
| echeances | jsonb | oui | liste (echeance_id, montant) choisie par le parent |
| montant | bigint | oui | |
| statut | text | oui | `creee` / `en_attente` / `acceptee` / `refusee` / `abandonnee` |
| url_paiement | text | non | page hébergée de l'agrégateur |
| paiement_id | uuid | non | rempli quand un paiement naît de la tentative |
Une tentative abandonnée ne crée pas de paiement : la liste des paiements reste propre.

**paiements** : l'objet central.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, famille_id | uuid | oui | |
| numero | text | oui | unique par école, PAI-2026-0131 (partie 6) |
| contact_id | uuid | non | qui a payé |
| origine | text | oui | `lien` / `manuel` / `direct` (payé directement sur le numéro marchand) |
| mode | text | oui | `mobile_money` / `virement` / `especes` / `autre` / `carte` |
| operateur | text | non | Flooz, Mixx by Yas, Orange Money, MTN, Moov, Wave, Free… (renvoyé par l'agrégateur) |
| telephone_payeur | text | non | |
| montant | bigint | oui | |
| statut | text | oui | `en_attente` / `a_verifier` / `confirme` / `echoue` / `annule` |
| date_paiement | timestamptz | oui | |
| transaction_id | text | non | celui de Clovi (paiement par lien), unique |
| reference | text | non | référence de l'opérateur ou du virement ; unique par école quand elle est remplie |
| relance_id | uuid | non | relance à l'origine du paiement (règle 3.12) |
| doublon | boolean | oui | une échéance était déjà payée (partie 8.4) |
| doublon_decision | text | non | `rembourse` / `affecte_suivante` |
| confirme_le, confirme_par | | non | confirme_par vide = confirmé par l'agrégateur |
| annule_le, annule_par, annule_motif | | non | motif obligatoire |
| saisi_par | uuid | non | paiement manuel |
| notes | text | non | |

**affectations** : quelle part du paiement va sur quelle échéance.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| paiement_id, echeance_id | uuid | oui | unique ensemble |
| montant | bigint | oui | > 0 |
Une seule fonction SQL (`appliquer_paiement`) écrit dans cette table et recalcule `echeances.montant_paye`.

**recus**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| numero | text | oui | unique par école, sans trou (partie 6) |
| paiement_id | uuid | oui | unique |
| jeton | text | oui | 22 caractères, pour `/r/<jeton>` |
| pdf_chemin | text | non | généré à la première demande puis gardé |
| statut_envoi | text | oui | `envoye` / `non_envoye` |
| envoye_le | timestamptz | non | |
| annule | boolean | oui | tampon « ANNULÉ », ne compte plus dans les totaux |
| contenu | jsonb | oui | copie figée de ce qui est imprimé (école, parent, lignes, totaux, reste à payer) : un reçu ne change jamais après coup |

**liens_paiement**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, famille_id, annee_id | uuid | oui | un lien actif par famille et par année |
| jeton | text | oui | 12 caractères base62, unique (partie 9) |
| actif | boolean | oui | |

**ouvertures_lien** : `lien_id`, `famille_id`, `relance_id` (dernière relance envoyée à la famille), `ouvert_le`. Une ouverture par famille et par heure au plus est comptée.

### 2.7 Relances et envois

**frais_rappels** : les rappels cochés pour un frais (« Un frais = ses relances »). (`frais_id`, `rappel_id`), unique.

**envois** : tous les messages d'un même rappel le même jour (ex. « J0, Scolarité tranche 2 », 64 familles).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, rappel_id | uuid | oui | |
| frais_id | uuid | oui | |
| libelle | text | oui | ex. « J0, Scolarité tranche 2 » (libellé J-x du rappel, recalculé si le rappel change) |
| jour | date | oui | unique (rappel_id, frais_id, jour) |
| prevu_a | timestamptz | oui | jour + heure du rappel, fuseau de l'école |
| mode | text | oui | mode de l'école au moment de la préparation |

**relances** : un message pour une famille.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, famille_id, envoi_id | uuid | oui | envoi_id = l'envoi le plus prioritaire du message |
| contact_id | uuid | non | |
| canal | text | oui | `whatsapp` / `email` |
| statut | text | oui | manuel : `prete` / `envoyee` / `passee` / `remplacee` / `inutile` ; automatique : `programmee` / `envoyee` / `recue` / `lue` / `echec` (+ `remplacee`, `inutile`) |
| raison | text | non | raison d'un échec ou d'un passage automatique (ex. « Paiement en attente ») |
| texte | text | oui | message final rendu (balises remplacées) |
| montant | bigint | oui | total du message |
| prevue_a | timestamptz | oui | |
| envoyee_le, recue_le, lue_le, lien_ouvert_le, payee_le | timestamptz | non | |
| envoyee_par | uuid | non | mode manuel |
| wa_message_id | text | non | identifiant WhatsApp (mode automatique) |
| tentatives | int | oui | défaut 0 |
| relance_remplacee_par | uuid | non | |

**relance_echeances** : (`relance_id`, `echeance_id`, `montant`) : le détail de chaque message.

**file_envois** : la seule file d'envoi sortante (WhatsApp automatique, e-mails, Telegram, Web Push).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| canal | text | oui | `whatsapp` / `email` / `telegram` / `push` |
| ecole_id | uuid | non | vide pour les envois de la plateforme |
| destinataire | text | oui | numéro, e-mail, chat Telegram, abonnement push |
| contenu | jsonb | oui | modèle + paramètres, ou objet + corps |
| objet_type, objet_id | text, uuid | non | ex. ('relance', id), ('recu', id), ('ticket', id) |
| statut | text | oui | `a_envoyer` / `en_cours` / `envoye` / `echec` |
| essais | int | oui | |
| prochain_essai_le | timestamptz | oui | |
| erreur | text | non | |
| ref_externe | text | non | identifiant renvoyé par le service |

### 2.8 Imports, historique, journal, notifications

**imports**
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id, cree_par | uuid | oui | |
| fichier_chemin, nom_fichier | text | oui | espace privé |
| nb_lignes | int | oui | 5 000 au plus |
| correspondance | jsonb | oui | colonne du fichier → champ Clovi |
| statut | text | oui | `colonnes` / `verification` / `termine` / `abandonne` |
| resultat | jsonb | non | nombres créés (élèves, familles, reliquats) |

**import_lignes** : `import_id`, `numero` (ligne du fichier), `donnees` jsonb, `etat` (`pret` / `sans_contact` / `a_corriger` / `ignoree`), `probleme` (texte affiché), `reliquat` bigint, `reliquat_coche` boolean.

**historique** : ce que montrent les blocs « Historique » des fiches (élève, famille, paiement, école admin).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | oui | |
| famille_id, eleve_id, paiement_id, frais_id | uuid | non | une ligne peut concerner plusieurs fiches |
| type | text | oui | relance_envoyee, echeance_en_retard, paiement_recu, recu_envoye, lien_ouvert, paiement_annule, import, etc. |
| texte | text | oui | phrase prête à afficher, ex. « Relance J+7 envoyée à M. Mensah sur WhatsApp, par Afi Koffi. » |
| acteur_id | uuid | non | |
| survenu_le | timestamptz | oui | |

**journal** : la trace de contrôle, jamais modifiée ni supprimée (pas de droit UPDATE ni DELETE, même pour la clé serveur hors purge).
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | non | |
| acteur_id | uuid | non | vide = système |
| assistance_id | uuid | non | → sessions_assistance : action faite en mode assistance |
| action | text | oui | ex. `paiement.annuler`, `eleve.supprimer`, `parametres.relances.modifier` |
| objet_type, objet_id | | non | |
| avant, apres | jsonb | non | valeurs changées |
| ip, navigateur | text | non | |
| cree_le | timestamptz | oui | |

**notifications** : la cloche.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | non | vide pour l'équipe Clovi |
| user_id | uuid | non | vide = tous les administrateurs de l'école |
| type | text | oui | `paiement_recu` / `echec_envoi` / `invitation_acceptee` / `relances_pretes` / `reponse_support` / `paiement_double` / `paiement_a_verifier` |
| titre, lien | text | oui | |
| lue_le | timestamptz | non | |

**webhooks_recus** : `source` (cinetpay, whatsapp), `contenu` jsonb, `recu_le`, `traite` boolean, `erreur`. Sert à rejouer et à comprendre un problème.

**compteurs** : numérotation sans trou.
| Champ | Type | Obl. | Note |
|---|---|---|---|
| ecole_id | uuid | non | vide pour les factures de Clovi et les tickets |
| type | text | oui | `recu` / `paiement` / `matricule` / `facture` / `ticket` |
| annee | int | oui | 0 si la série ne repart pas chaque année |
| prochain | int | oui | modifiable dans Paramètres > Paiement (« Prochain numéro ») tant qu'il est supérieur au dernier utilisé |
Clé primaire (ecole_id, type, annee).

### 2.9 Vues calculées (lecture seulement)
- `v_echeances` : échéances + statut du jour (règle 3.8).
- `v_eleves` : élève + classe de l'année ouverte + famille + contact principal + montant de l'année, payé, dû à ce jour (§3.7), reste dû, statut, sans_contact, en_pause (règle 3.9).
- `v_familles` : totaux par famille.
- `v_paiements` : paiement + parent + élèves concernés + libellé « Pour ».
- `v_a_faire` : lignes « À faire aujourd'hui » (partie 8.8).
- Les rapports passent par des fonctions SQL (`rapport_*`) qui prennent l'école, la période, la comparaison et les filtres (partie 3.13).

### 2.10 Schéma des relations
```mermaid
erDiagram
  ecoles ||--o{ membres : "a"
  profils ||--o{ membres : "est"
  ecoles ||--|| abonnements : "a"
  formules ||--o{ abonnements : "fixe le prix"
  ecoles ||--o{ factures : "reçoit"
  ecoles ||--o| comptes_marchands : "a"
  ecoles ||--o{ annees_scolaires : "a"
  annees_scolaires ||--o{ classes : "contient"
  cycles ||--o{ classes : "regroupe"
  ecoles ||--o{ familles : "a"
  familles ||--o{ contacts : "a"
  familles ||--o{ eleves : "regroupe"
  eleves ||--o{ inscriptions : "a"
  classes ||--o{ inscriptions : "reçoit"
  annees_scolaires ||--o{ frais : "a"
  frais ||--o{ tranches : "a"
  frais ||--o{ groupes_tarif : "a"
  frais ||--o{ frais_rappels : "coche"
  rappels ||--o{ frais_rappels : "est coché"
  textes_clovi ||--o{ rappels : "version choisie"
  eleves ||--o{ echeances : "doit"
  frais ||--o{ echeances : "génère"
  eleves ||--o{ remises : "a"
  familles ||--o{ paiements : "fait"
  paiements ||--o{ affectations : "se répartit"
  echeances ||--o{ affectations : "reçoit"
  paiements ||--o| recus : "donne"
  familles ||--o{ liens_paiement : "a"
  familles ||--o{ tentatives_paiement : "tente"
  envois ||--o{ relances : "contient"
  familles ||--o{ relances : "reçoit"
  relances ||--o{ relance_echeances : "liste"
  echeances ||--o{ relance_echeances : "est rappelée"
  ecoles ||--o{ tickets : "ouvre"
  tickets ||--o{ ticket_messages : "contient"
  ecoles ||--o{ journal : "trace"
```

---

## 3. Formules et règles de calcul

Toutes ces formules vivent dans `src/moteur/calculs.ts` (fonctions pures, testées avec Vitest) **et**, pour celles qui touchent l'argent, dans des fonctions SQL. Les deux versions sont testées avec les mêmes exemples.

### 3.1 Multiple de 5 (contrainte du mobile money)
L'agrégateur refuse un montant XOF qui n'est pas un multiple de 5 (documentation CinetPay, paramètre `amount`). Donc :
- les montants saisis (frais, remise en montant, paiement manuel partiel) DOIVENT être des multiples de 5 ;
- les montants calculés (tranches, remises en %) sont arrondis au multiple de 5 inférieur, et la dernière tranche prend l'écart.
Cette règle complète la règle 2 du PRD (« arrondi au franc ») : voir partie 11, point 1.

### 3.2 Montant d'une classe pour un frais
`montant_classe(frais, classe)` = montant du groupe de tarif qui contient la classe. Tarif `unique` : un seul groupe avec toutes les classes concernées.

### 3.3 Répartition en tranches
Pour un montant M et des parts p1…pn (somme = 100) :
- tranche i (i < n) = arrondi_inf_5(M × pi / 100)
- tranche n = M - somme des tranches 1 à n-1.
Exemple : 100 000 F en 3 parts égales (33,33 / 33,33 / 33,34) → 33 330, 33 330, 33 340. Exemple de l'écran [5.2 (3/3)] : CM2 450 000 F, parts 40 / 30 / 30 → 180 000, 135 000, 135 000.
Une fois : une tranche à 100 %. Mensuel : une tranche par mois coché, chacune au montant mensuel M.

### 3.4 Remise
- En pourcentage r : remise de chaque échéance non payée = arrondi_inf_5(montant_brut × r / 100). Exemple : 150 000 F, 3 tranches de 50 000, remise 10 % → 5 000 par tranche, échéances de 45 000 F (exemple du PRD).
- En montant R : R est réparti sur les échéances non payées du frais au prorata de leur montant brut, avec la même règle (arrondi inférieur au multiple de 5, la dernière prend l'écart).
- Une remise ajoutée en cours d'année ne touche que les échéances dont `montant_paye = 0`. Celles déjà payées en partie ou en totalité ne changent pas.
- Remise > montant du frais pour cet élève (total des échéances non payées) : refusée (partie 4).
- Supprimer une remise remet `montant_remise = 0` sur les échéances non payées.

### 3.5 Génération des échéances d'un élève
Pour chaque frais actif de l'année qui le concerne (`toutes`, `certaines` avec sa classe, ou `inscrits` avec une inscription au frais) et pour chaque tranche :
- montant_brut = part de la tranche (3.3) du montant de sa classe (3.2) ;
- montant_remise = selon 3.4 ;
- libellé = « {nom court du frais}, {nom de la tranche en minuscules} », ex. « Scolarité, tranche 2 », « Cantine, janvier », « Inscription » (une fois : le nom seul).
Cas :
- **Création du frais** : échéances pour tous les élèves concernés. Si des échéances sont déjà passées, la fenêtre demande « Échéances déjà passées : Déjà réglées avant Clovi | À encaisser » (partie 11, point 6).
- **Élève ajouté en cours d'année** : seulement les échéances à venir (date ≥ aujourd'hui) ; puis la question « Ajouter aussi les N échéances déjà passées ? » avec la liste.
- **Inscription à un frais « élèves inscrits »** : échéances à partir du mois de la date d'inscription.
- **Changement de classe** : les échéances non échues et non payées (`date >= aujourd'hui` et `montant_paye = 0`) sont recalculées avec le montant de la nouvelle classe ; frais de la nouvelle classe que l'ancienne n'avait pas : ajoutés (à venir seulement) ; frais que la nouvelle classe n'a pas : échéances à venir annulées.
- **Départ (archivage)** : échéances à venir non payées annulées (motif « Départ de l'élève ») ; impayés passés gardés et toujours relancés.
- **Modification du montant d'un frais** : seules les échéances avec `montant_paye = 0` sont recalculées ; la confirmation dit « N échéances seront mises à jour, P déjà payées ou entamées ne changent pas ».

### 3.6 Mensuel : date de chaque mois (règle 12 du PRD)
date = jour J du mois ; si le mois a moins de J jours, dernier jour du mois. Exemples : J = 31 → 30/11/2026, 28/02/2027 (29 en année bissextile). Premier paiement affiché dans l'aide : « Premier paiement le 05/10/2026. »

### 3.7 Reste dû
- Échéance : `reste_du = montant_brut - montant_remise - montant_paye`, où `montant_paye` = somme des affectations des paiements au statut `confirme` (pas `en_attente`, pas `a_verifier`, pas `annule`).
- Élève, famille, frais : somme des `reste_du` des échéances non annulées.
- « Montant de l'année » d'un élève : somme des `montant_du` non annulés.
- **Dû à ce jour** (élève, parent, frais) = somme des `reste_du` des échéances non annulées dont la date est ≤ aujourd'hui. C'est le chiffre des listes (colonne « Dû à ce jour (FCFA) », chiffre du haut, filtre « Dû à ce jour : plus de … »). Le **Reste dû** de toute l'année (échéances à venir comprises) s'affiche sur les fiches (élève, parent, frais).

### 3.8 Statut d'une échéance (vue `v_echeances`, calculé avec « aujourd'hui » de l'école)
Dans cet ordre, la première règle vraie gagne :
1. `annulee` → **Annulée**
2. `reste_du = 0` → **Payée**
3. un paiement `en_attente` ou `a_verifier` couvre l'échéance → **En attente**
4. `date_echeance < aujourd'hui` → **En retard**
5. `montant_paye > 0` → **Partiellement payée**
6. `date_echeance = aujourd'hui` → **Due**
7. sinon → **À venir**
Un paiement annulé fait donc revenir l'échéance à son statut d'avant, sans rien stocker.

### 3.9 Statut d'un élève (vue `v_eleves`)
Le statut ne parle que du paiement. Première règle vraie : **Archivé** (statut archive) ; **En retard** (au moins une échéance En retard) ; **Partiellement payée** (au moins une) ; **Due** (au moins une Due) ; **À jour**.
- **Sans contact** (pas de famille, ou contact principal sans WhatsApp ni e-mail) n'est pas un statut : `v_eleves.sans_contact = true`. Dans la colonne Contact : « - » puis la mention orange « Aucun numéro » (text-xs, warning). Vue « Sans contact » dans le sélecteur de vues. Ces élèves ne sont pas relancés, mais ils comptent dans « En retard » et dans « Parents en retard » s'ils ont du retard.
- **En pause** (pause de la famille active ou « Ne plus relancer ») n'est pas un statut : `v_eleves.en_pause = true`, petite icône pause grise à côté du nom (infobulle « Relances en pause »), vue « En pause ».
« Élèves à jour » (Rapports) = élèves actifs sans échéance En retard ni Due.

### 3.10 Taux de recouvrement (règle 7)
Sur une période P (de d1 à d2, d2 ≤ aujourd'hui) : échéances non annulées dont la date est dans P et ≤ aujourd'hui.
taux = somme(montant_paye) / somme(montant_du). Exemple : 12 000 000 F dus au 15/01, 9 600 000 F payés → 80 %.
« Cette année » = depuis le début de l'année scolaire. Sur l'Accueil, une décimale (74,8 %) ; ailleurs, entier (74 %).

### 3.11 Ventilation de l'année (règle 9)
- Montant attendu = somme des `montant_brut` des échéances de l'année (annulées comprises seulement si elles portent un paiement annulé, sinon exclues).
- Remises = somme des `montant_remise`.
- Paiements annulés = somme des montants des paiements `annule` de l'année.
- Montant dû = attendu - remises - paiements annulés.
- Encaissé = somme des paiements `confirme` de l'année.
- Reste dû = montant dû - encaissé.
Ces 6 lignes sont cliquables et ouvrent la liste filtrée (PRD §6.12).

### 3.12 Relances et paiements (règle 8)
- **Attribution** : un paiement est « après relance » si la famille a reçu une relance envoyée (statut envoyee, recue ou lue) dans les 30 jours qui précèdent le paiement et que le paiement couvre au moins une échéance de cette relance. `paiements.relance_id` = la dernière de ces relances ; la relance prend `payee_le`.
- **Payé après relance** (période) = familles relancées sur la période dont une relance a `payee_le` rempli / familles relancées sur la période. Exemple de [11.4] : 306 / 885 = 35 %.
- **Lien ouvert** = familles relancées dont une relance a `lien_ouvert_le` rempli / familles relancées.
- **Taux de paiement par rappel** = même calcul restreint aux relances de ce rappel.
- **Délai de paiement après relance** = `payee_le - envoyee_le` ; moyenne en jours (une décimale) et répartition : le jour même, 1 à 3 jours, 4 à 7 jours, plus de 7 jours.
- **Résultats d'un envoi en manuel** [7.3] : 5 colonnes Parents, Envoyées, Lien ouvert, Payé, En attente (pas encore envoyées). Chaque % est sur le nombre de parents (ex. Envoyées 61 = 95 %, Payé 52 = 81 %). Statuts de la liste : Envoyée, Lien ouvert, Payé après relance, En attente.
- **Résultats d'un envoi en automatique** [7.3 auto] : Parents, Envoyées, Reçues, Lues, Lien ouvert, Payé, Échecs ; chaque % est calculé sur l'étape d'avant (Reçues / Envoyées, Lues / Reçues, Lien ouvert / Reçues, Payé / Lien ouvert).
- Affichage : le nombre, puis le % dans une petite pastille grise à côté (« 72 » + « 41 % »), jamais « 72, 41 % ».

### 3.13 Comparaisons (règle 10)
- Toujours à période égale : du 1er au jour J de ce mois contre du 1er au jour J du mois d'avant ; « Cette année » (année scolaire jusqu'à aujourd'hui) contre la même durée de l'année scolaire précédente.
- Évolution d'un montant ou d'un nombre : `(actuel - avant) / avant`, en %, entier, avec la flèche. Évolution d'un taux : `actuel - avant`, en points (« 3,1 pts » sur l'Accueil, « 3 pts » ailleurs).
- Période d'avant à 0 : pas de %, afficher « Nouveau » ou rien.
- Couleur selon le sens : encaissé, taux, élèves à jour, payé après relance : hausse verte ; reste dû, en retard, échecs, délai de paiement : hausse rouge.

### 3.14 Accueil de l'école [3.1]
Bandeau du haut, sur une ligne, sans cartes : période à gauche (« Ce mois-ci » par défaut), 4 chiffres au centre (libellé aligné à gauche au-dessus de la valeur, petite courbe, évolution §3.13), état du compte à droite.
- **Encaissé** (période) = paiements confirmés de la période. Montant abrégé (§3.16, ex. « 8,9 M FCFA »).
- **Recouvrement** = taux 3.10 sur la période, à une décimale ; évolution en points.
- **Reste à encaisser** (période) = somme des `reste_du` des échéances dont la date est dans la période et ≤ aujourd'hui.
- **En retard** = nombre d'élèves actifs au statut En retard (§3.9), affiché « 52 élèves » ; une baisse est verte.
- Petite courbe de chaque chiffre : 10 points sur la période (valeur cumulée pour Encaissé, valeur du jour pour les autres).
- **Compte** (à droite, cliquable → Paramètres > Abonnement [2.9]) : point vert « Compte actif » si l'abonnement est à jour ; orange « Renouvellement dans N jours » à 7 jours ou moins de la fin de la période payée ; rouge « Abonnement expiré » + lien « Renouveler » après la date.
- Clic sur un chiffre : Encaissé → [11.2], Recouvrement et Reste à encaisser → [11.3], En retard → [4.1] vue En retard.

Au centre : « Bonjour {prénom} ! » et « Voici où en sont les paiements de l'école. », puis les actions du jour (§8.8).

**Grand graphique « Encaissé au fil du temps »** (centré, 860 px) : en haut le total de la période en grand + l'évolution en % ; courbe de l'encaissé **cumulé** jour par jour de la période (trait indigo plein) et de la période d'avant (pointillé indigo clair), axe vertical en montants abrégés, infobulle au survol avec les deux valeurs du jour ; légende des deux périodes. Granularité : jour pour un mois ou moins, semaine jusqu'à 3 mois, mois au-delà.

**3 cartes** (3 lignes chacune, montants en FCFA, bouton pilule en bas) :
- **Prochaines échéances** = les 3 prochaines dates distinctes (≥ demain) par frais : frais, date, attendu (somme des `montant_du`), nombre d'élèves. Bouton « Voir les frais » → [5.1].
- **Derniers paiements** = les 3 derniers paiements (confirmés ou à vérifier) : parent, prénoms des enfants, montant, date et heure. Clic → [6.2] ou [6.2 bis]. Bouton « Tous les paiements » → [6.1].
- **Parents en retard** = les 3 parents dont le reste dû en retard est le plus grand : nom du parent, prénoms des enfants en retard, montant en retard, nombre de jours de retard de la plus ancienne échéance. Clic → fiche parent [4.7]. Bouton « Voir les impayés » → [4.1] vue En retard.

### 3.15 Administration Clovi [10.0]
- **Écoles actives** = écoles au statut `active` à la fin de la période (les écoles en essai sont comptées à part).
- **MRR** = somme, pour les écoles actives, du prix mensuel appliqué après remise (un abonnement trimestriel ou annuel est ramené au mois). Les écoles en accès à vie comptent dans les écoles actives mais **pas** dans le MRR (prix affiché « - » dans la liste) ; leur facture unique compte dans le revenu du mois où elle est payée. Affichage abrégé : « 1,14 M FCFA ».
- **Statut affiché d'une école** : `essai` → Essai, `active` → Actif (ou **À vie** en vert si `acces_a_vie`), facture en retard → Impayé, `suspendue` → Suspendu, `lecture_seule` → Lecture seule.
- **Nouvelles écoles** = écoles créées dans la période.
- **En retard de paiement** = écoles avec au moins une facture `en_retard`.
- **Revenu au fil du temps** = factures payées par Clovi, par semaine (« Ce mois-ci » : 1-7, 8-14, 15-21, 22-28, 29-fin) ou par mois (autres périodes), à côté de la période précédente.
- **À surveiller** : factures en retard ; essais qui finissent dans 7 jours ou moins (avec « Aucune formule choisie » si l'école n'a pas encore choisi de formule) ; tickets sans réponse de l'équipe depuis plus de 24 h ; écoles à 80 % ou plus du plafond de leur formule (« Bientôt Pro ») ; écoles suspendues.
- **Top écoles** = les 5 écoles qui ont encaissé le plus (paiements confirmés de leurs parents) sur la période.
- **Écoles par formule** = nombre d'écoles (essai et actives) par formule, et leur %.
- **Dernière activité** (liste des écoles) = date de la dernière action d'un membre de l'école dans le journal.
- **Formule d'une école** = formule dont la tranche contient le nombre d'élèves actifs le jour de la facture ; le changement de formule s'applique à la facture suivante.

### 3.16 Montants abrégés (graphiques et cartes seulement)
≥ 1 000 000 : « 1,14 M » (3 chiffres significatifs) ; ≥ 1 000 : « 150 k » ; dans les tableaux, toujours le montant complet « 1 140 000 ».

---

## 4. Règles de validation et messages

Message affiché sous le champ (rouge, bordure rouge), effacé dès que le champ change. Pour une action impossible : fenêtre d'avertissement (pourquoi, quoi faire, bouton qui y mène).

| Où | Règle | Message |
|---|---|---|
| Connexion | e-mail ou mot de passe faux | « E-mail ou mot de passe incorrect. » |
| Invitation, profil | mot de passe < 8 caractères | « 8 caractères minimum. » |
| Invitation | jeton expiré ou déjà utilisé | page « Cette invitation n'est plus valable. Demandez-en une nouvelle à l'administrateur. » |
| Membres | 3e administrateur | « 2 administrateurs maximum. » |
| Membres | le dernier administrateur se retire | « Transférez d'abord le rôle d'administrateur. » |
| Membres | e-mail déjà membre | « Cette personne fait déjà partie de l'école. » |
| Images | type réel pas PNG, JPG ou WEBP (SVG compris) | « Format non accepté : PNG, JPG ou WEBP. » |
| Images | > 2 Mo (5 Mo pour une capture du support) | « Image trop lourde : 2 Mo maximum. » |
| École | nom, contact affiché vides | « Obligatoire. » |
| Élève | prénom, nom, classe vides | « Obligatoire. » |
| Élève | numéro WhatsApp invalide pour le pays | « Numéro incomplet. » ou « Numéro invalide. » |
| Élève | numéro déjà utilisé | pas une erreur : aide « (i) Ce numéro appartient à Kodjovi Mensah. » et l'élève rejoint ce parent |
| Élève | matricule déjà pris | « Ce matricule est déjà utilisé par Kossi Mensah. » |
| Élève | supprimer avec un paiement | avertissement « Cet élève a des paiements : il ne peut pas être supprimé. Archivez-le. » + bouton « Archiver » |
| Import | fichier > 5 Mo, > 5 000 lignes, format non lu | « Fichier trop lourd (5 Mo maximum). », « 5 000 lignes maximum par import. », « Format non lu : utilisez Excel (.xlsx, .xls) ou CSV. » |
| Import | colonnes obligatoires non associées | « Associez les colonnes Élève, Classe et WhatsApp du contact. » (WhatsApp peut rester vide sur une ligne : élève sans contact, mention « Aucun numéro ») |
| Import, ligne | classe inconnue, numéro incomplet, élève en double | « Classe inconnue », « Numéro incomplet », « Élève en double (ligne 12) » |
| Frais | nom vide | « Obligatoire. » |
| Frais, étape 2 | une classe concernée sans montant | bouton Continuer bloqué + « CM1 B et CM2 B n'ont pas de montant. » |
| Frais, tous montants | pas multiple de 5 | « Le montant doit être un multiple de 5 F. » |
| Frais, tranches | total des parts ≠ 100 % | « Total : 95 %. Il doit faire 100 %. » |
| Frais, tranches | date vide ou hors de l'année scolaire | « Date hors de l'année scolaire (01/09/2026 au 31/07/2027). » |
| Frais, mensuel | jour hors 1 à 31, aucun mois coché | « Entre 1 et 31. », « Cochez au moins un mois. » |
| Frais | supprimer un frais qui a des paiements | avertissement « Ce frais a des paiements : archivez-le. » |
| Remise | > montant | « La remise dépasse le montant du frais (450 000 F). » |
| Remise | % hors 1 à 100 | « Entre 1 et 100 %. » |
| Paiement manuel | aucune échéance cochée | bouton bloqué, infobulle « Choisissez d'abord une échéance » |
| Paiement manuel | montant d'une ligne > reste dû | « Le reste dû est de 150 000 F. » (pas de trop-perçu) |
| Paiement manuel | date dans le futur | « La date ne peut pas être dans le futur. » |
| Paiement, référence | déjà utilisée dans l'école | « Cette référence est déjà utilisée par le paiement PAI-2026-0118. » |
| Annulation | motif vide | « Indiquez le motif. » |
| Rappels | jours hors 1 à 60, heure vide ou invalide (HH:MM) | « Entre 1 et 60 jours. », « Obligatoire. » ; l'heure se saisit en 24 h (08:00, « 8h » est accepté et remis en 08:00) |
| Rappels | deux rappels actifs avec le même libellé (ex. deux J-3) | avertissement non bloquant sous la liste : « Deux rappels actifs tombent le même jour (J-3). Le parent ne recevra qu'un seul message ce jour-là. » |
| Paramètres > Relances | passer en automatique sans consentement coché | « Confirmez que les parents acceptent de recevoir vos messages. » |
| Paramètres > Paiement | clé API refusée par l'agrégateur au test de liaison | « CinetPay refuse ces identifiants. Vérifiez la clé API et l'identifiant du site. » |
| Numéro de reçu | « Prochain numéro » ≤ dernier utilisé | « Le dernier reçu porte le n° 141 : choisissez 142 ou plus. » |
| Année scolaire | fin ≤ début, chevauchement | « La fin doit être après le début. » |
| Aide | description vide | « Décrivez votre demande. » |
| Toute école en lecture seule ou suspendue | toute écriture | boutons masqués + bandeau « Votre abonnement est terminé : le compte est en lecture seule. » avec « Voir l'abonnement » |

Formulaire rempli puis fermé (croix, Échap, clic dehors) : « Abandonner les modifications ? ». Les données saisies ne sont jamais perdues lors d'une erreur serveur (toast rouge « Réessayer »).

---

## 5. Droits par rôle

### 5.1 Qui voit quoi

Niveaux pour un membre, par module : **Aucun** (module absent du menu et de la recherche), **Voir**, **Voir et modifier**. Un administrateur a tout.

| Action | Administrateur | Membre « Voir » | Membre « Voir et modifier » | Équipe Clovi |
|---|---|---|---|---|
| Accueil : voir | oui | oui | oui | en assistance |
| Élèves : voir, exporter | oui | oui | oui | en assistance |
| Élèves : ajouter, modifier, importer, changer de classe, pause, remise, archiver | oui | non | oui | en assistance |
| Élèves : supprimer | oui | non | non | en assistance |
| Frais : créer, modifier, archiver | oui | non | oui (module Frais) | en assistance |
| Paiements : enregistrer, vérifier, renvoyer le reçu | oui | non | oui | en assistance |
| Paiements : **annuler** | oui | non | **non** (argent) | en assistance |
| Paiements en double : décider | oui | non | non | en assistance |
| Relances : envoyer, passer, mettre en pause, suspendre, corriger un numéro | oui | non | oui | en assistance |
| Reçus : voir, télécharger, renvoyer | oui | voir et télécharger | oui | en assistance |
| Rapports : voir, exporter | oui | oui | oui | en assistance |
| Paramètres (toutes les sections sauf Mon profil) | oui | non | non | en assistance |
| Mon profil, Aide | oui | oui | oui | non |
| Administration (`/admin`) | non | non | non | oui |

Accès « Voir » : les boutons d'action sont **masqués** (pas grisés). La fenêtre d'invitation [2.4] propose les lignes Accueil, Élèves, Frais, Paiements, Relances, Reçus et Rapports (dessinée le 18/12).

### 5.2 Mise en place dans la base (RLS)
- RLS active sur **toutes** les tables.
- Fonctions SQL `security definer`, stables :
  - `est_equipe()` : l'utilisateur est dans `equipe` et actif ;
  - `en_assistance(ecole)` : il a une session d'assistance ouverte sur cette école ;
  - `droit(ecole, module, niveau)` : vrai si administrateur actif de l'école, ou membre actif avec un niveau suffisant, ou `en_assistance(ecole)` ;
  - `ecole_ecrivable(ecole)` : statut `essai` ou `active`.
- Lecture : `using (droit(ecole_id, '<module>', 'voir'))`. Écriture : `with check (droit(ecole_id, '<module>', 'modifier') and ecole_ecrivable(ecole_id))`.
- Tables d'argent (`paiements`, `affectations`, `recus`, `echeances`, `compteurs`) : **aucune écriture directe** depuis le navigateur. Elles changent seulement par des fonctions SQL (`enregistrer_paiement`, `confirmer_paiement`, `annuler_paiement`, `generer_echeances`…) qui vérifient elles-mêmes les droits et écrivent le journal.
- **Chiffres de l'administration** (élèves par école, encaissé, relances du mois, dernière activité, top écoles) : l'équipe ne lit pas les tables des écoles ; elle passe par des fonctions `security definer` (`admin_stats_ecoles`, `admin_stats_ecole`) réservées à `est_equipe()`, qui ne renvoient que des totaux, jamais de nom de parent ou d'élève.
- Tables de la plateforme (`formules`, `factures`, `reglages_plateforme`, `equipe`, `tickets`) : lecture par l'école de ses propres factures et tickets ; écriture réservée à `est_equipe()`, sauf création de ticket et de message par l'école.
- La page parent et le reçu public n'utilisent jamais la session d'un utilisateur : le serveur lit avec la clé serveur, **seulement** les données de la famille du jeton.
- Tests obligatoires : un utilisateur de l'école A ne lit ni n'écrit rien de l'école B ; un membre « Voir » ne peut rien écrire ; une école en lecture seule ne peut rien écrire.

### 5.4 Équipe Clovi (administration)
- **Propriétaire** (YAWO) : tout, y compris Paramètres de l'administration (Entreprise, Facturation, Équipes, Notifications). Un seul propriétaire.
- **Membre** : niveau par menu (Aucun, Voir, Voir et modifier) pour Accueil, Écoles, Formules et prix, Factures, Support ; un menu « Aucun » disparaît du menu et de la recherche. « Ouvrir le compte d'une école » est un droit à part (`peut_assister`). Paramètres reste réservé au propriétaire.
- Fonction `droit_equipe(menu, niveau)` sur le modèle de `droit()` ; `est_equipe()` reste vrai pour tout membre actif. Donner l'accès à vie, retirer l'accès à vie, supprimer une école : propriétaire ou membre « Voir et modifier » sur Écoles.
- Chaque membre règle ses propres notifications (Paramètres > Notifications lui montre seulement ses lignes).

### 5.3 Mode assistance
1. « Ouvrir le compte » [10.2] crée une ligne `sessions_assistance` et ouvre `/<slug-école>/accueil` dans un nouvel onglet.
2. Bandeau jaune or en haut : « Mode assistance, Groupe scolaire Les Étoiles » + bouton « Quitter » (ferme la session, `fin = now()`).
3. Toutes les écritures portent `assistance_id` dans le journal et apparaissent dans l'historique de l'école côté admin.
4. Session fermée d'office après 2 h sans activité.
4 bis. Seuls le propriétaire et les membres avec `peut_assister` voient « Ouvrir le compte ».
5. L'équipe ne voit jamais les clés des comptes marchands, même en assistance.

---

## 6. Numérotation et formats

### 6.1 Numéros
| Document | Format | Série | Où le numéro naît |
|---|---|---|---|
| Reçu | `{préfixe}-{AAAA}-{NNNN}` ex. **REC-2026-0142** | par école et par année scolaire (AAAA = année du début) ; repart à 0001 | à la confirmation du paiement |
| Paiement | `PAI-{AAAA}-{NNNN}` ex. PAI-2026-0131 | par école et par année scolaire | à la création du paiement |
| Matricule | `MAT-{NNNN}` ex. MAT-0142 | par école, ne repart pas | à la création de l'élève sans matricule |
| Facture Clovi | `{préfixe}-{AAAA}-{NNNN}` ex. FAC-2026-0047 | plateforme, par année civile | à l'émission |
| Ticket | `#{N}` ex. #24 | plateforme | à la création |
- **Sans trou** : le numéro est pris dans la table `compteurs` par `update … set prochain = prochain + 1 returning` **dans la même transaction** que la création. Si la transaction échoue, le numéro n'est pas consommé (une séquence Postgres laisserait des trous : interdite ici).
- Un reçu annulé garde son numéro (tampon ANNULÉ) : la série reste continue.
- Le préfixe et le prochain numéro des reçus se règlent dans Paramètres > Paiement ; ceux des factures dans Administration > Paramètres > Facturation (« Prochaine facture : FAC-2026-0053. Le compteur repart à 0001 chaque 1er janvier. »).
- N sur 4 chiffres au moins (0142), plus si besoin (10000).
- Dans les listes et les messages, le numéro est écrit en entier (partie 11, point 2).

### 6.2 Formats (un seul fichier : `src/lib/format.ts`)
| Donnée | Format | Exemple |
|---|---|---|
| Montant | espaces des milliers (espace insécable fine), sans décimale, unité après | 1 250 000 FCFA |
| Montant dans une colonne « (FCFA) » | nombre seul | 1 250 000 |
| Montant abrégé (graphiques, cartes admin) | règle 3.16 | 77,5 M FCFA ; 150 k |
| Remise | signe moins et espace | - 15 000 |
| Pourcentage | entier, espace avant % | 74 % (Accueil : 74,8 %) |
| Points | | 3 pts (Accueil : 3,1 pts) |
| Date | JJ/MM/AAAA | 15/12/2026 |
| Date dans l'historique | jour et mois en lettres | 15 décembre ; « Aujourd'hui », « Hier » |
| Heure | HH:MM, 24 h | 07:30 |
| Date et heure | | 13/12/2026 à 10:42 |
| Téléphone | indicatif + groupes de 2 | +228 90 45 67 12 |
| Valeur vide | tiret court gris | - |
| Délai | jours, une décimale | 2,4 jours |
- Tous les calculs de date utilisent le fuseau de l'école (`ecoles.fuseau`).
- Saisie d'un montant : espaces ajoutés pendant la frappe, « FCFA » dans le champ à droite.
- Saisie d'une date : champ JJ/MM/AAAA + icône calendrier (composant `ChampDate`).
- Saisie d'un téléphone : sans indicatif, il est ajouté selon le pays de l'école ; stockage E.164.
- Export Excel : montants en nombres (pas en texte), dates en vraies dates, en-tête avec nom de l'école, titre, période et date d'export ; toute cellule texte qui commence par `=`, `+`, `-` ou `@` est précédée d'une apostrophe (protection contre les formules piégées).

---

## 7. Thème et composants

### 7.1 Un seul fichier de thème
- C'est le fichier CSS global créé par `shadcn init` (`src/app/globals.css`). **Aucun second fichier de thème.**
- Il reprend exactement les variables de `DESIGN.md` (clair et sombre) : `--background`, `--foreground`, `--card`, `--popover`, `--primary` (#4F46E5), `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1` à `--chart-5`, `--sidebar-*`, et les variables ajoutées à la façon shadcn : `--success`, `--warning`, `--info` (avec leur `-foreground`, déclarées dans `@theme inline`).
- Ajouts propres à Clovi, nommés par leur rôle :
  - `--cycle-1` à `--cycle-4` (points de couleur des cycles) ;
  - `--assistance` (jaune or du bandeau du mode assistance) ;
  - `--sidebar-admin` (menu de l'administration, indigo foncé) ;
  - `--formule-1` à `--formule-4` : #4F46E5, #F47230, #00B894, #F2A600 (anneau « Écoles par formule ») ;
  - `--card-flat-border` : 8 % de noir.
- `--radius: 0.625rem`. **Cartes arrondies à 16 px** (Rhea met 24 px) : une seule règle dans le fichier de thème, `[data-slot="card"] { border-radius: 16px; }`, boutons et champs inchangés. Polices : Geist (texte), Geist Mono (numéros de reçu, références, balises).
- Règles de mise en page reprises de `DESIGN.md` (à écrire une fois dans les composants, jamais dans un écran) :
  - menu latéral 216 px, éléments de 28 px, texte **14 px / 20 px**, recherche 32 px, avatar 24 px + nom seul en bas ;
  - survol du menu = voile très léger, actif = fond plus marqué + texte gras ;
  - menu réductible en icônes avec infobulles ;
  - écran figé : seul le contenu du panneau blanc arrondi défile ;
  - **défilement façon Shopify** : le grand titre de la page (et sa phrase dessous) défile avec le contenu ; dès qu'il est passé, une **barre compacte** de 52 px apparaît collée en haut du panneau, sur toute sa largeur : icône de la page + titre en petit (14 px, demi-gras), fond du panneau, trait fin dessous ; le contenu passe dessous. Sur une page qui ne défile pas, rien n'apparaît. Les fiches gardent leur barre du haut collée qui reprend le nom (`FicheMiseEnPage`) ;
  - style **Rhea** de shadcn (plus compact et plus arrondi : boutons et champs de 32 px, cartes plus serrées), **sauf les champs** : Rhea leur met un fond gris plein, Clovi les remet en **fond blanc avec contour fin** comme Vega. Dans `input`, `input-group`, `select`, `native-select`, `textarea`, `combobox`, `checkbox`, `radio-group` : remplacer `border-transparent bg-input/50` (ou `bg-input/90`) par `border-input bg-background shadow-xs`. Réglé une fois dans les composants, jamais dans un écran ;
  - **couleurs** : l'indigo est réservé à la sélection et aux actions (bouton principal, bouton radio et contour de la carte choisie, badge « Choisie », pastilles de rappel J-x, liens) ; tout ce qui est passif est en gris neutre (balises des textes en fond gris et texte normal, élément sélectionné d'une liste en fond gris, fond de l'aperçu WhatsApp) ;
  - cartes de l'accueil admin : classe **`card-flat`** (trait de 8 % de noir, **aucune ombre**, même dans un panneau `.panel-white`) ;
  - en haut d'une page, à côté du bouton principal : bouton contour **« Autres actions ▾ »** (texte + chevron), jamais un bouton icône « ⋯ » ; il ouvre le même menu (Exporter, Importer…). Le « ⋯ » reste pour le menu d'une ligne de tableau ;
  - pagination flottante « ‹ 1-50 sur 412 › » en bas à gauche du panneau, dès qu'il faut défiler, 50 lignes par page ;
  - fenêtres qui s'allongent en douceur (hauteur animée 0,2 s) sans disparaître ;
  - choix sélectionné : contour indigo (`ring-1 ring-primary`, bord `primary`) sur un fond indigo très léger (`bg-primary/5`).
- Interdit dans un écran : couleur brute (`bg-blue-500`), surcharge `dark:` de couleur, taille de police ou ombre écrite en dur, composant restylé localement.
- Logo et icônes dans `public/marque/` (logo clair, logo sombre, icône d'appli, favicon), référencés par leur nom.

### 7.2 Composants shadcn à ajouter (`pnpm dlx shadcn@latest add …`)
`sidebar breadcrumb button card table checkbox field label input input-group textarea select combobox toggle toggle-group radio-group switch dialog alert-dialog sheet drawer dropdown-menu popover calendar tooltip badge avatar tabs separator alert empty skeleton spinner progress pagination kbd command chart item collapsible sonner`
(le toast des projets Base UI : prendre celui que la CLI propose pour Base UI.)

Variantes à ajouter dans les composants (pas dans les écrans) :
- `Badge` : `success`, `warning`, `info` (fond 10 %, texte plein), `outline` pour les statuts neutres.
- `Button` : forme du style Rhea (pas de retouche) ; `size="sm"` dans les lignes ; variante `gris` pour les actions groupées (fond gris, texte noir, avec icône).

### 7.3 Composants produit (`src/components/produit/`), faits seulement en combinant des composants shadcn
| Composant | Fait de | Où |
|---|---|---|
| `Coquille` (menu école ou admin, panneau, menu réduit, profil en bas, cloche) | Sidebar, Avatar, DropdownMenu, Tooltip | partout |
| `EnTetePage` (titre + icône, période en pilule grise sans bordure, ⋯ Exporter/Importer, bouton principal) qui défile, avec sa `BarreCompacte` collée au défilement (§7.1) | Button, DropdownMenu | toutes les pages |
| `ChiffresEnLigne` (libellé gris, valeur, évolution colorée, sans carte) | texte + Badge | haut des listes, Accueil |
| `BarreOutils` (vue « Tous 412 ⇅ » + recherche + « Filtres » avec pastille) et `PilulesFiltres` (croix, Tout effacer) | InputGroup, DropdownMenu, Popover, Badge | toutes les listes |
| `TableauDonnees` (en-tête gris arrondi, cases à cocher, barre d'actions groupées, ligne Total, clic = fiche, ⋯ Modifier/Archiver/Supprimer, ligne annulée grisée et montant barré) | Table, Checkbox, DropdownMenu | toutes les listes |
| `PaginationFlottante` | Pagination | listes |
| `FicheMiseEnPage` (960 px, retour + Autres actions, nom collé en haut au défilement, colonne principale + colonne droite) | Card, Button, DropdownMenu | fiches élève, parent, frais, paiement, relances d'un frais, école admin, ticket |
| `ProchaineAction` | Card, Badge, Button | fiches |
| `Historique` (groupé par jour, heure à droite) | Item, Separator | fiches |
| `HistoriqueCommentable` : `Historique` + champ « Laisser un commentaire… » (avatar, barre d'icônes, « Publier ») et la ligne « Seuls vous et votre équipe voyez les commentaires. » ; fil vertical à points carrés, commentaires sur fond gris | Card, Textarea, Button | fiche école admin [10.2] |
| `IdentifiantsLegaux` (lignes Nom + Numéro, corbeille, « Ajouter un identifiant », aide « Exemples selon le pays : RCCM, NIF, IFU, NCC, NINEA. ») | Card, Field, Input, Button | Paramètres > École [2.2], Administration > Entreprise [10.5] |
| `VueDocument` (fond gris, barre Retour + nom du fichier + Télécharger, page A4 794 × 1123) | Button | reçu PDF, facture PDF |
| `BadgeStatut` (table unique statut → libellé + couleur, partie 7.4) | Badge | partout |
| `ChampMontant` (FCFA à droite, espaces pendant la frappe, multiple de 5) | InputGroup | formulaires |
| `ChampDate` (JJ/MM/AAAA + calendrier) | InputGroup, Popover, Calendar | formulaires |
| `ChampTelephone` (indicatif de l'école) | InputGroup | formulaires |
| `AideChamp` (une ligne, 11 px, icône info) | FieldDescription | sous les champs |
| `CartesChoix` (indigo clair quand choisi) | ToggleGroup / RadioGroup | création de frais, enregistrer un paiement, aide |
| `FenetreFluide` (hauteur animée, étapes) | Dialog | toutes les fenêtres |
| `ZoneDepot` (pièce jointe, tirets) | input file | import, capture d'écran |
| `ImageCliquable` (rond photo / carré logo, pastille appareil photo, voile au survol) | Avatar | profil, école |
| `ApercuWhatsApp` (bulle arrondie aux 4 coins sur le fond gris du panneau, gras, lien bleu, heure en bas à droite) | Card | modèles, envoi |
| `PastilleRappel` (libellé J-x calculé, indigo clair ; gris si le rappel est coupé) | Badge | Paramètres, relances, fiches |
| `ChoixVersion` (cartes radio : « Version 1 Courte », texte avec les balises en pastilles grises, contour indigo + badge « Choisie ») | RadioGroup, Card, Badge | Modèles de messages |
| `RecuPdf` (react-pdf) et `ApercuRecu` | Card | reçus, page parent |
| `RechercheGlobale` (Ctrl K / ⌘K, pastilles de catégories, résultats groupés, « Ouvrir ↵ ») | Command, Dialog, Kbd | coquille |
| `BandeauAssistance`, `BandeauLectureSeule`, `BandeauInfo` (fermable) | Alert | coquille, reçus |
| `MiseEnRoute` (« 1 sur 4 », 4 étapes, fermable) | Card, Progress | Accueil vide |
| `ListeAFaire` | Item, Button | Accueil |
| `CarteChiffreAdmin` (valeur, courbe remplie à droite, %, valeur d'avant) | Card card-flat, Chart | Accueil admin |
| `BatonsPeriode` (axe des montants, survol d'un seul bâton avec son montant et celui d'avant) | Chart | Accueil admin, Rapports |
| `Anneau` (total au centre, légende avec nombre et % en pastille séparée) | Chart | Accueil admin, Rapports |
| `EtatVide` (3 cas : première fois, aucun résultat, rien sur la période) | Empty | toutes les listes |
| `Chargement` (squelette de page) | Skeleton | toutes les pages |

### 7.4 Table unique des statuts (dans `src/secteur-ecole/statuts.ts`)
| Objet | Statut | Variante Badge |
|---|---|---|
| Échéance | Payée | success |
| | Due | info |
| | En retard | destructive |
| | Partiellement payée | warning |
| | En attente | warning |
| | À venir | outline |
| | Annulée | outline, texte barré |
| Élève | À jour success ; Due info ; En retard destructive ; Partiellement payée warning ; Archivé outline (sans contact = mention « Aucun numéro » warning dans la colonne Contact ; en pause = icône à côté du nom) | |
| Paiement | Confirmé success ; À vérifier warning ; En attente warning ; Échoué destructive ; Annulé outline (ligne grisée, montant barré) | |
| Relance | Prête info ; Programmée outline ; Envoyée info ; Reçue outline ; Lue outline ; Lien ouvert info ; Payé après relance success ; Échec destructive ; Passée, Remplacée, Inutile outline | |
| Reçu | Envoyé success ; Non envoyé warning ; Annulé destructive (tampon) | |
| Relances d'un frais | Active success ; En pause warning | |
| Frais | Actif success ; Archivé outline | |
| École (admin) | Essai info ; Actif success ; Impayé destructive ; Suspendu warning ; Lecture seule outline | |
| Facture | Payée success ; En attente warning ; En retard destructive ; Annulée outline | |
| Ticket | Nouveau info ; En cours warning ; Résolu success | |
| Membre | Actif success ; Invité outline | |
Statuts alignés à gauche, jamais centrés.

**Libellés fixes de l'interface** : « Ce mois-ci » (jamais « Ce mois »), « Espèces » (mode de paiement, jamais « Espèces à l'école »), « Payé après relance » (au singulier, statut comme chiffre), « fiche du parent », « Dû à ce jour (FCFA) » (listes), « Reste dû » (fiches).

### 7.5 Fichiers de règles dans le projet
- `DESIGN.md` (étape 4) copié à la racine du projet.
- `docs/REGLES-DESIGN.md` : fourni avec cette spec (annexe de la procédure + ce qui est propre à Clovi).
- `docs/SPEC.md` : cette spec.
- `CLAUDE.md` : fourni avec cette spec (partie 10.2).

---

## 8. Moteur des relances, des paiements et des envois

### 8.1 Tâches planifiées (Supabase Cron → route serveur protégée par `TACHES_SECRET`)
| Tâche | Fréquence | Ce qu'elle fait |
|---|---|---|
| `preparer-relances` | toutes les 15 min | pour chaque école dont il est entre 00:00 et 00:15 (fuseau de l'école) : prépare les relances du jour (8.2). Idempotente (contrainte unique). |
| `envoyer-relances` | toutes les 5 min | mode automatique : met en file les relances `programmee` dont l'heure est passée (8.3). Mode manuel : à l'heure du 1er rappel du jour, notification + e-mail « N relances à envoyer » + push. |
| `traiter-file` | chaque minute | envoie la `file_envois` (WhatsApp, e-mail, Telegram, push), par lots de 50, avec les nouvelles tentatives. |
| `reverifier-paiements` | toutes les heures | interroge l'agrégateur pour chaque paiement `en_attente` et chaque tentative `en_attente` de moins de 48 h (8.4). |
| `quotidien-ecoles` | chaque jour à 06:00 UTC | fin d'essai, factures (émission, retard, suspension), passage en lecture seule, notifications d'échéances. |
| `purge` | chaque jour à 03:00 UTC | supprime les écoles fermées depuis plus de 30 jours et celles en lecture seule depuis plus de 12 mois (données, fichiers) ; supprime les tentatives abandonnées de plus de 90 jours ; garde le journal anonymisé. |
Chaque tâche écrit son début, sa fin et ses erreurs dans les journaux (Vercel + Sentry). Une tâche qui échoue réessaie au passage suivant sans doublon.

### 8.2 Préparer les relances du jour (une école, jour D)
1. Rien si : école ni en essai ni active ; D dans une pause de l'école (vacances) ; aucun frais avec relances actives.
2. **Jours d'envoi** : si D n'est pas un jour d'envoi coché, les rappels qui tombaient ce jour-là sont reportés au prochain jour d'envoi coché (ils ne sont pas perdus). Pendant une pause de vacances, ils ne sont pas préparés (PRD).
3. Pour chaque frais avec relances `active` et chaque rappel actif coché pour ce frais, trouver les échéances visées :
   - `avant` J jours : `date_echeance = D + J` ;
   - `jour_meme` : `date_echeance = D` ;
   - `apres` J jours : `date_echeance = D - J`.
4. Garder seulement les échéances : non annulées, `reste_du > 0`, élève actif, famille ni en pause ni « Ne plus relancer », contact principal joignable (WhatsApp, sinon e-mail), **sans paiement en attente depuis moins de 24 h** (sinon raison « Paiement en attente »).
5. **Grouper par famille** : un seul message par famille pour le jour D, qui liste toutes ses échéances visées (tous frais, tous rappels). Le texte utilisé est celui du rappel le plus prioritaire (après > jour même > avant ; à priorité égale, le plus grand nombre de jours) : texte Clovi du moment de ce rappel, dans la version choisie pour ce rappel. `envoi_id` = l'envoi de ce rappel.
6. **Remplacée** : si la famille a une relance plus ancienne encore `prete` ou `programmee`, elle passe en `remplacee`.
7. Créer les lignes `envois` (une par rappel et par frais du jour), `relances` (statut `prete` en manuel, `programmee` en automatique, `prevue_a` = D + heure du rappel), `relance_echeances`, et rendre le texte (8.5).
8. Juste avant l'envoi (automatique) ou à l'ouverture de la file (manuel), le moteur revérifie chaque relance : si tout est payé → `inutile` ; si un paiement est en attente depuis moins de 24 h → `passee` avec la raison ; si le montant a changé → texte rendu à nouveau.

### 8.3 Envoyer
**Mode manuel** [7.4, 7.5, 7.7]
- La file « À envoyer aujourd'hui » liste les relances `prete` (celles d'hier non envoyées et non remplacées comprises), groupées par envoi, avec le total.
- « Envoyer » ou « Envoyer puis suivante » : ouvre `https://wa.me/<numéro sans +>?text=<texte encodé>` dans un nouvel onglet, passe la relance en `envoyee` (`envoyee_par`, `envoyee_le`), écrit l'historique, affiche le parent suivant. Clovi ne peut pas savoir si l'utilisateur a vraiment appuyé sur la flèche dans WhatsApp : c'est accepté.
- « Passer » → `passee` ; « Mettre en pause » → fenêtre [7.6] sur la famille.
- Contact sans WhatsApp mais avec e-mail : la relance part **par e-mail** à l'heure du rappel, sans action (canal `email`), dans les deux modes.
- Rien à envoyer : écran [7.7] avec la prochaine relance prévue.

**Mode automatique** [7.4 auto, 7.4 auto bis]
- À `prevue_a`, si `envois_suspendus = false` : la relance entre dans `file_envois` (canal `whatsapp`, modèle Meta approuvé + paramètres).
- Retour de WhatsApp (webhook) : `sent` → `envoyee`, `delivered` → `recue`, `read` → `lue`, `failed` → `echec` avec la raison traduite (ex. code « destinataire injoignable » → « Numéro sans WhatsApp », et `contacts.sans_whatsapp = true`).
- Échec et « Réessayer un envoi échoué » actif : **une** nouvelle tentative 2 h plus tard ; sinon la relance reste en échec, apparaît dans « À faire aujourd'hui » et, si « Me prévenir des échecs » est actif, dans les notifications.
- « Corriger le numéro » [7.4 auto bis] : corrige le contact (donc la fiche de l'élève et de la famille), remet `sans_whatsapp = false`, renvoie tout de suite.
- « Suspendre les envois » : `envois_suspendus = true` ; rien ne part. À la reprise, les relances du jour pas encore parties partent ; celles des jours précédents passent en `passee` (raison « Envois suspendus »).
- Réponses des parents au numéro de Clovi (webhook `messages`) : réponse automatique, une fois par 24 h et par parent : « Ce numéro envoie seulement les rappels de l'école. Pour toute question : {contact_ecole}. » Le message reçu est ajouté à l'historique de la famille. Si le parent écrit « STOP », la famille passe en « Ne plus relancer » (motif « Demandé par le parent ») et l'école est notifiée.

**Message de confirmation** (après chaque paiement confirmé) : texte Clovi « confirmation » dans la version choisie par l'école (`ecoles.version_confirmation`) + lien du reçu. Automatique : part tout seul. Manuel : bouton « Envoyer le reçu » qui ouvre WhatsApp avec le message et le lien du PDF ; tant qu'il n'est pas envoyé, le reçu est « Non envoyé ».

**Message d'annulation** (paiement annulé) : texte fixe en première version : « Bonjour {civilite} {nom_parent}, le paiement de {montant} du {date} (reçu {numero_recu}) a été annulé par l'école. Pour toute question : {contact_ecole}. »

### 8.4 Paiements
**Par le lien (page parent [9.1] à [9.4])**
1. Le parent ouvre `/p/<jeton>` : la page affiche l'école (nom, logo, contact), « Bonjour {civilite} {nom} », ses enfants et les échéances avec `reste_du > 0` et une date ≤ aujourd'hui + 30 jours, « En retard » en premier, tout coché. Rien dans ces 30 jours : « Rien à payer pour l'instant » + la prochaine échéance + « Appeler l'école » + « Télécharger le dernier reçu » s'il y en a un (PRD : « Tout est à jour » et le dernier reçu). Le lien ouvert est enregistré (`ouvertures_lien`, `relances.lien_ouvert_le` de la dernière relance envoyée).
2. « Payer enfant par enfant » désactivé : « Montant à payer » en lecture seule [9.1 ter].
3. « Payer N FCFA » : le serveur recalcule tout (jamais de montant venu du navigateur), crée une `tentative_paiement` (transaction_id unique), appelle l'agrégateur (`POST https://api-checkout.cinetpay.com/v2/payment` : montant, `XOF`, description, `notify_url`, `return_url`, `channels: ALL`, `metadata` = tentative), puis redirige vers `payment_url` (page hébergée de l'agrégateur). Clovi ne gère pas cette page.
4. Échéances d'une tentative en cours depuis moins de 15 minutes : affichées « Paiement en cours » et non cochables, pour éviter un double paiement.
5. Retour (`return_url`) : la page relit le statut. Confirmé → « Paiement reçu » [9.2] avec « Télécharger le reçu ». Refusé → « Le paiement n'est pas passé » [9.4] avec « Réessayer » seulement (la page de l'agrégateur propose déjà tous les moyens). En attente → page « Paiement en cours de confirmation » (à dessiner, §11.2) : « Vous recevrez le reçu sur WhatsApp. »
7. Lien plus valable (jeton inconnu, école fermée, ou plus rien à payer sur ce lien et aucun reçu) → page « Ce lien n'est plus valable » (à dessiner, §11.2) avec le contact de l'école.
6. Pas de compte marchand relié : la page affiche les montants et « Payer » est remplacé par le contact de l'école ; les messages ne contiennent pas de lien.

**Notification de l'agrégateur** (`/api/webhooks/cinetpay`)
1. Répondre 200 à un GET (test de disponibilité).
2. POST : vérifier le jeton HMAC de l'en-tête `x-token` avec la clé de l'école (Vault) ; enregistrer le contenu dans `webhooks_recus`.
3. Ne jamais croire le contenu : appeler `POST https://api-checkout.cinetpay.com/v2/payment/check` (`apikey`, `site_id`, `transaction_id`).
4. `ACCEPTED` et montant identique → `confirmer_paiement` (crée le paiement s'il n'existe pas, statut `confirme`, opérateur, téléphone, affectations, recalcul des échéances, numéro de reçu, reçu, historique, notification « Paiement reçu », message de confirmation). Montant différent → paiement `a_verifier` + notification.
5. Statut d'attente de l'opérateur (ex. `WAITING_FOR_CUSTOMER`) → paiement `en_attente` (ne pas le marquer échoué).
6. `REFUSED` → tentative `refusee`, paiement `echoue` s'il existait ; les échéances reviennent à leur statut.
7. Tout est **idempotent** : la même notification peut arriver plusieurs fois ; un paiement déjà confirmé ne change plus (verrou `select … for update` sur la tentative).
8. Vérification horaire : chaque paiement `en_attente` est revérifié toutes les heures ; au-delà de 48 h sans réponse, il passe `echoue` et l'école voit « Paiement non confirmé par l'opérateur » dans l'historique.

**Paiement enregistré à la main** [6.3]
- Choisir l'élève ou le parent (Combobox sur élèves et contacts), cocher les échéances (montant de chaque ligne modifiable vers le bas : paiement partiel), mode (Espèces, Virement, Mobile money, Autre), date (aujourd'hui par défaut), référence (facultative ; obligatoire pour un virement).
- Espèces, Autre, Virement saisis par un administrateur ou un membre « modifier » : `confirme` tout de suite.
- Aide de la fenêtre (une ligne) selon le mode d'envoi : manuel « Le reçu est créé : envoyez-le ensuite au parent depuis le paiement. » (après l'enregistrement, on arrive sur le détail [6.2] avec le toast « Paiement enregistré : envoyez le reçu au parent ») ; automatique [6.3 auto] « Le reçu part tout seul au parent sur WhatsApp. » (toast « reçu envoyé »).
- Mobile money saisi à la main avec une référence (paiement direct sur le numéro marchand) : `a_verifier` [6.2 bis] (l'ancien écran [6.4] est fusionné dans [6.2 bis] ; « Vérifier » dans la liste ou dans À faire ouvre [6.2 bis]). « Confirmer le paiement » ou « Rejeter » après contrôle sur le compte marchand. Si l'agrégateur permet de retrouver la transaction par sa référence, la fenêtre affiche « Transaction trouvée sur le compte marchand » ; avec CinetPay, la vérification par référence de l'opérateur n'est pas documentée : contrôle à l'œil sur le compte marchand (partie 11, point 7).
- Tant qu'un paiement est `a_verifier`, ses échéances sont « En attente » : pas de relance pendant les 24 h qui suivent la déclaration, puis les relances reprennent tant que le paiement n'est pas confirmé (texte de [6.2 bis] : « les relances continuent tant que ce n'est pas fait »).
- La référence est unique dans l'école.

**Paiement en double**
- Si, à la confirmation, une échéance couverte est déjà payée : le paiement est confirmé avec `doublon = true` (l'argent est arrivé), l'école est alertée (notification + ligne « 1 paiement en double » dans « À faire aujourd'hui »).
- Fenêtre « Paiement en double » : « Remboursé par l'école » (le paiement passe `annule` avec le motif « Remboursé par l'école », reçu annulé, sans message au parent) ou « Affecter à l'échéance suivante » (les montants vont sur les prochaines échéances dues de la famille, dans l'ordre des dates ; le reçu est refait avec les nouvelles lignes, même numéro).

**Annuler un paiement** [6.5] (administrateur seulement)
- Fenêtre de confirmation « Annuler ce paiement ? » + motif obligatoire. Effets : statut `annule`, affectations retirées des montants payés (échéances revenues à leur statut), reçu `annule` (tampon ANNULÉ), message d'annulation au parent, journal, historique. Le remboursement éventuel est fait par l'école, hors de Clovi.

### 8.5 Rendu d'un message (`src/moteur/messages.ts`)
- Le texte du lien de paiement dit « Un reçu vous sera envoyé après le paiement. » (jamais « automatiquement » : en mode manuel, c'est l'école qui l'envoie).
- Les textes viennent **seulement** de `textes_clovi` (§2.3) : l'école ne les écrit pas et ne les modifie pas ; elle choisit la version. Les informations de l'école et du parent sont remplies automatiquement.
- Balises (utilisées seulement dans les textes Clovi) : `{civilite}`, `{nom_parent}`, `{prenom_eleve}`, `{classe}`, `{frais}`, `{montant}`, `{echeance}`, `{jours}` (« 3 jours », « 1 jour »), `{lien_paiement}`, `{ecole}`, `{contact_ecole}` (et `{numero_recu}`, `{lien_recu}`, `{date_paiement}` pour la confirmation). Dans Modèles de messages, chaque balise s'affiche en pastille grise avec un nom lisible (« Parent », « Élève et classe », « Montant », « Date d'échéance », « Nombre de jours », « Lien de paiement », « Nom de l'école », « Contact de l'école »…).
- `{nom_parent}` vide → la civilité seule devient « Monsieur » ou « Madame ».
- Plusieurs enfants : le groupe `{prenom_eleve} ({classe})` est répété et joint par « , » et « et » : « Kossi (CM2 A) et Ama (CE2) ». Au-delà de 4 enfants : « Kossi, Ama, Efua et 2 autres enfants ».
- `{frais}` : « la tranche 2 de scolarité » ; plusieurs : « la tranche 2 de scolarité et la cantine de janvier ».
- `{montant}` : total de la relance, « 292 500 FCFA ». `{echeance}` : date la plus ancienne des échéances du message.
- `{lien_paiement}` : `https://clovi.online/p/<jeton>` ; vide si pas de compte marchand (la phrase qui le contient est alors retirée).
- `{contact_ecole}` : « M. Amouzou (économe), +228 90 12 34 56 ».
- **Gras à l'envoi** : le montant et la date d'échéance sont entourés d'étoiles WhatsApp (`*292 500 FCFA*`), dans les deux modes ; le lien de paiement n'est **jamais** mis en gras.
- Le message rendu ne dépasse jamais 1 024 caractères (limite WhatsApp des modèles) grâce à la règle des enfants ci-dessus ; tests Vitest avec une famille de 6 enfants.
- L'aperçu montre toujours le vrai message d'un parent réel de l'école (jamais les balises), avec le gras.

### 8.6 Modèles WhatsApp (mode automatique)
WhatsApp exige que chaque message envoyé hors réponse soit un **modèle approuvé** par Meta (catégorie « utilité »). Comme les textes sont imposés, c'est simple :
1. Chaque texte Clovi (12 en tout) est converti une fois et soumis à Meta par l'équipe Clovi avant la mise en service : chaque balise devient `{{n}}`, deux balises séparées seulement par un espace deviennent **un seul** paramètre (ex. `{civilite} {nom_parent}`), un point est ajouté si le texte finit par une balise (WhatsApp refuse un modèle qui commence ou finit par un paramètre), les étoiles sont posées autour des paramètres montant et date.
2. Le statut (`en_revue`, `approuve`, `refuse`) est suivi par le webhook `message_template_status_update` et visible seulement dans l'administration Clovi. Une version non approuvée n'est pas proposée aux écoles en mode automatique.
3. Un texte modifié par l'équipe Clovi devient un nouveau modèle Meta ; l'ancien reste utilisé jusqu'à l'approbation du nouveau.
4. Les paramètres ne contiennent ni retour à la ligne ni tabulation (remplacés par un espace).

### 8.7 File d'envoi (`traiter-file`)
- Une seule file pour WhatsApp, e-mail, Telegram et push (relances automatiques, reçus, notifications, e-mails du matin, réponses du support, nouveaux tickets).
- Lots de 50, verrou `for update skip locked` pour ne jamais envoyer deux fois.
- Nouvelles tentatives : WhatsApp relance = règle de l'école (une fois après 2 h) ; autres canaux = 3 essais (5 min, 30 min, 2 h) puis `echec` visible dans le journal.

### 8.8 Actions du jour (vue `v_a_faire`) [3.1]
Les actions s'affichent en **pastilles** centrées sous « Bonjour », chacune avec son nombre (« Vérifier les paiements 3 »). Une pastille n'apparaît que si son nombre est au-dessus de 0.
| Pastille | Condition | Clic |
|---|---|---|
| Relances à envoyer (manuel) | relances `prete` | [7.4] |
| Relances en échec (automatique) | relances `echec` du jour ou d'avant non corrigées | [7.4 auto] filtré |
| Vérifier les paiements | paiements `a_verifier` | [6.1] vue À vérifier (un seul : [6.2 bis]) |
| Paiements en double | `doublon = true` sans décision | [6.1] filtré |
| Reçus non envoyés | reçus `non_envoye` non annulés | [8.1] vue Non envoyés |
| Élèves sans WhatsApp | élèves actifs avec `sans_contact` | [4.1] vue Sans contact |
| Relier le compte marchand | pas de compte relié | [2.7] |
- Ordre d'urgence (de haut en bas du tableau) ; **3 pastilles au plus**. S'il en reste, une dernière pastille « +N » ouvre un petit menu « Autres actions » avec les suivantes (nom, nombre, flèche) [3.1 bis].
- Rien à faire [3.1 ter] : à la place des pastilles, une ligne grise avec une coche verte « Tout est à jour pour aujourd'hui. »

### 8.9 Notifications
- Cloche : paiement reçu, paiement à vérifier, paiement en double, échec d'envoi, invitation acceptée, relances prêtes, réponse du support. Un point sur la cloche, la liste en fenêtre [1.4].
- E-mail du matin (mode manuel) aux administrateurs et aux membres « Relances : modifier » : « 23 relances à envoyer aujourd'hui » + bouton.
- Push (appli installée) : mêmes événements que la cloche, si la personne l'a accepté.

### 8.10 Nouvelle année scolaire [2.8]
Fenêtre en 4 étapes depuis « Préparer l'année 2027-2028 » (écran à dessiner pendant le développement, au modèle de « Créer un frais ») :
1. **Année** : nom, début, fin (proposés : +1 an).
2. **Classes et frais** : classes copiées (même cycle, même ordre) ; frais copiés avec les mêmes tarifs et des dates décalées d'un an, à cocher.
3. **Passage des élèves** : chaque élève va dans la `classe_suivante` de sa classe ; dernière classe = « Sortant » (archivé) ; tableau modifiable pour les redoublants et les départs.
4. **Impayés** : liste des élèves avec un reste dû, à cocher un par un (aucun coché par défaut, « Tout cocher » disponible). Pour chaque élève coché : une échéance « Reliquat 2026-2027 » dans un frais `reliquat`, datée du premier jour de la nouvelle année.
Validation : nouvelle année `ouverte`, ancienne `cloturee` (consultable en lecture seule), échéances de la nouvelle année générées, liens de paiement de la nouvelle année créés.

### 8.11 Import des élèves [4.5, 4.6, 4.6 bis]
1. **Fichier** : .xlsx, .xls ou .csv, 5 Mo, 5 000 lignes au plus, envoyé dans l'espace privé ; lu par le serveur (SheetJS). « Télécharger le modèle » donne un fichier .xlsx propre.
2. **Colonnes** : reconnaissance automatique par l'en-tête (sans accents ni casse) avec un dictionnaire : élève / nom et prénom / nom + prénom séparés ; classe ; matricule ; nom du parent / tuteur ; téléphone / tel / whatsapp / contact ; e-mail ; lien (père, mère) ; reste / impayé / reliquat. Les colonnes non reconnues sont « Ignorée ». Obligatoires : Élève, Classe, WhatsApp du contact.
3. **Vérification** : chaque ligne passe en `pret`, `sans_contact` (importé sans relance) ou `a_corriger` (classe inconnue, numéro incomplet, élève en double avec la ligne d'avant ou un élève existant). Les cellules à corriger sont modifiables dans le tableau ; ⋯ « Ignorer la ligne ». Résumé discret sur une ligne : « 414 élèves sur 418 seront importés ».
4. Numéro sans indicatif : indicatif du pays de l'école ajouté. Même numéro = même famille (aussi avec les familles déjà dans Clovi).
5. Impayés de l'an dernier : bandeau « 12 élèves ont un impayé de l'an dernier (310 000 FCFA) » + « Choisir les élèves » qui déplie la liste à cocher (aucun coché par défaut). Reliquat créé seulement pour les cochés.
6. « Importer N élèves » : une seule transaction (tout ou rien) ; puis génération des échéances des frais déjà créés (règle 3.5) ; résultat dans l'historique de l'école.

### 8.12 Abonnement des écoles et facturation Clovi [2.9, 10.1 à 10.5]
- Création d'une école : par l'équipe (pays, formule, fin d'essai) ou par l'école elle-même depuis « Créer un compte école » (nom de l'école, pays, prénom, nom, e-mail, mot de passe) : statut `essai`, fin d'essai = aujourd'hui + durée d'essai. L'écran d'inscription est à dessiner pendant le développement au modèle de [1.2].
- Facture émise à `prochaine_facture_le` (le 1er du mois en mensuel) : formule selon le nombre d'élèves actifs ce jour-là (3.15), prix après remise ; e-mail à l'administrateur avec le lien de paiement de la facture (agrégateur de Clovi, mobile money ou carte) et le PDF.
- Pas de prélèvement automatique en première version : l'école paie chaque facture par son lien (partie 11, point 3). Paramètres > Abonnement [2.9] affiche « Prochaine facture le JJ/MM/AAAA : N FCFA » et la liste des factures (FAC-2026-NNNN, mêmes numéros que dans l'admin), sans carte « Moyen de paiement » : « Chaque facture se paie par son lien, en mobile money ou par carte. »
- Facture non payée à `echeance_le` → `en_retard` ; après `delai_suspension_jours` → école `suspendue` : lecture seule, aucune relance ne part, la page de paiement des parents reste ouverte (l'argent va à l'école), bandeau « Abonnement impayé » avec le lien de la facture.
- Fin d'essai sans facture payée → `suspendue` de la même façon. Paiement reçu → `active` à l'instant.
- Abonnement arrêté (résiliation) → `lecture_seule` ; données gardées 12 mois puis supprimées (tâche `purge`).
- « Fermer le compte » (Zone dangereuse [2.2]) : confirmation en tapant le nom de l'école ; relances arrêtées ; données supprimées 30 jours après ; l'équipe peut annuler pendant ces 30 jours.
- Autres actions de la fiche école [10.2] : Changer de formule, Prolonger l'essai, Remise, **Donner l'accès à vie**, Renvoyer une facture, Suspendre, Supprimer (confirmation en tapant le nom).
- **Accès à vie** [10.2 accès à vie] : fenêtre « Donner l'accès à vie » : Montant payé (FCFA, multiple de 5, aide « 0 si l'accès est offert. »), Mode de paiement (Virement, Mobile money, Espèces, Autre), Note (facultatif), encadré « Une facture « Accès à vie » de N FCFA est créée, déjà payée. Ensuite, plus aucune facture ne part et l'école n'est jamais suspendue. Vous pouvez retirer cet accès plus tard. » Effets, dans une seule fonction SQL `donner_acces_a_vie` : facture `type = acces_a_vie` payée (même à 0 FCFA, pour la trace), `abonnements.acces_a_vie = true`, `prochaine_facture_le` vidée, factures `en_attente` annulées, école `active` si elle était en essai ou suspendue, ligne d'historique « Accès à vie donné par Yawo : 1 500 000 FCFA payés par virement (facture FAC-2026-0052). Plus aucune facture mensuelle. » Fiche : chiffre Abonnement « À vie », bloc « Accès à vie, depuis le JJ/MM/AAAA, N FCFA payés, Aucune facture à venir », plus de « Prochaine action » de facturation. Côté école, Paramètres > Abonnement affiche « Accès à vie » sans prochaine facture. « Retirer l'accès à vie » (Autres actions) : confirmation, la facturation reprend au 1er du mois suivant selon la formule du nombre d'élèves.
- **Factures PDF** : voir §8.15.

### 8.13 Aide et support [1.7, 10.7, 10.8]
- « Nouvelle demande » : type, description, capture (image, mêmes règles de sécurité, 5 Mo). Contexte joint automatiquement : page, navigateur, appareil, utilisateur, école, date.
- Nouveau ticket → message Telegram par le bot via la file d'envoi : « Nouveau bug, Groupe scolaire Les Étoiles : Le reçu de M. Mensah ne part pas… » (80 premiers caractères) + lien vers le ticket. **Le jeton du bot est stocké côté serveur, jamais affiché publiquement.**
- Réponse de l'équipe → message visible dans « Mes demandes » + e-mail « Vous avez une réponse à votre demande » avec un bouton qui ouvre la demande ; statut passé à « En cours » si « Nouveau ».
- Message de l'école sur un ticket « Résolu » → le ticket revient « En cours ».
- Côté école : ⋯ Voir la demande, Ajouter un message, Fermer la demande. Côté équipe : onglets Ouverts / Fermés avec compteurs, ⋯ Voir le ticket, Marquer en cours, Fermer le ticket, Rouvrir.

### 8.14 Recherche globale
- Fonction SQL `rechercher(ecole, texte, categorie)` avec `unaccent` + `pg_trgm` : élèves (prénom, nom, matricule), parents (nom, téléphone), paiements (numéro, référence), reçus (numéro), relances (famille), pages (liste fixe des écrans et sections de Paramètres). Admin : écoles, factures, pages.
- 5 résultats par catégorie, seulement dans les modules auxquels la personne a accès. Ctrl K / ⌘K ouvre, Entrée ouvre le résultat choisi, Échap ferme.

---

### 8.15 Documents PDF : reçu du parent et facture d'abonnement
Faits avec `@react-pdf/renderer` côté serveur, format A4, Geist, gris et noir (indigo seulement pour le logo Clovi). Montants en FCFA avec espaces, **montant en lettres** en français (fonction `montantEnLettres`, ex. « deux cent quatre-vingt-douze mille cinq cents francs CFA »), testée de 0 à 999 999 999.
**Reçu du parent** [8.2 PDF], `/r/<jeton>` :
1. En-tête : logo et nom de l'école, adresse, contact (économe), identifiants légaux de l'école sur une ligne (« RCCM : … ; NIF : … ») ; à droite « REÇU ».
2. « Reçu de » : civilité, nom et téléphone du parent ; à droite N° REC-2026-0142, date et heure, mode (« Mobile money (Flooz) »), référence.
3. Tableau Élève / Classe / Désignation / Montant, une ligne par échéance réglée, au montant de l'échéance avant remise.
4. Sous-total, une ligne par remise (« Remise fratrie (5 % sur Ama) : -7 500 »), **Total payé**.
5. « Arrêté le présent reçu à la somme de : … » (montant en lettres).
6. Encadré « Situation après ce paiement (année 2026-2027) » : reste à payer et prochaine échéance.
7. Tampon **PAYÉ** vert (ou **ANNULÉ** rouge) à gauche des totaux, jamais sur du texte.
8. QR code de vérification vers `clovi.online/r/<jeton>` avec la phrase « Scannez pour vérifier ce reçu » ; pied « Émis avec Clovi », « Page 1/1 ».
L'aperçu dans l'appli [8.2] montre les mêmes lignes et le même ordre que le PDF.
**Facture d'abonnement** [10.4 PDF], de Clovi à l'école, sur le modèle de YAWO :
1. Logo de Clovi à gauche, « FACTURE » à droite.
2. « À l'ordre de : » nom de l'école en capitales, adresse, identifiants légaux de l'école ; à droite Réf (FAC-2026-0047), Date, Période, Échéance.
3. Tableau Désignation / Quantité / Prix unitaire / Total (ex. « Abonnement Clovi, formule Croissance (201 à 500 élèves), décembre 2026 », 1, 30 000, 30 000).
4. Total HT, TVA (taux %), **Total à payer** sur fond gris.
5. « Arrêtée la présente facture à la somme de : … ».
6. Si payée : « Payée le JJ/MM/AAAA par mobile money (réf. …) » en vert ; sinon le lien de paiement de la facture.
7. Mention de bas de facture (réglage), puis pied : nom de l'entreprise en capitales, adresse, téléphone, e-mail, site, identifiants légaux de Clovi, « Page 1/1 ».
Les infos de l'école et de Clovi sont **copiées dans la facture à l'émission** (`factures.client`, `factures.entreprise`) : une facture déjà émise ne change jamais. « Voir une facture d'exemple » (Paramètres > Facturation) rend une facture fictive avec les réglages en cours.

### 8.16 Paramètres et notifications de l'administration [10.5]
- Même coquille que les Paramètres de l'école : menu principal réduit en icônes (logo, recherche, menus, Paramètres actif, avatar), colonne « Paramètres, Clovi SARL, Espace d'administration » avec Entreprise, Facturation, Équipes, Notifications. Un bouton Enregistrer par section.
- **Entreprise** : logo (ImageCliquable), nom, pays, ville, adresse du siège, téléphone, e-mail de facturation, site web (facultatif), identifiants légaux (`IdentifiantsLegaux`). « Ces informations apparaissent sur les factures envoyées aux écoles. »
- **Facturation** : préfixe, prochain numéro (supérieur au dernier utilisé), aperçu du prochain numéro ; TVA en % ; « Encaissement des factures » : compte CinetPay de Clovi (Connecté, identifiant masqué, date de liaison, « Tester la liaison ») ; « Bas de facture » : mention, « Voir une facture d'exemple ».
- **Équipes** : tableau Membre (avatar, nom, e-mail), Rôle, Accès (résumé « Écoles, Support, ouvrir le compte d'une école »), Statut (Actif, Invité), ⋯ (Modifier les accès, Renvoyer l'invitation, Désactiver) ; « Inviter un membre » : e-mail + niveau par menu + interrupteur « Ouvrir le compte d'une école ».
- **Notifications** : carte Telegram (« Relié au compte Telegram de Yawo, depuis le JJ/MM/AAAA », Envoyer un test, Délier ; sinon « Relier Telegram » qui ouvre le bot avec un code à usage unique valable 10 min) ; tableau des 8 événements avec un interrupteur E-mail et un interrupteur Telegram (le résumé de la semaine n'a que l'e-mail). Les envois passent par `file_envois`.
- **Mon profil** de l'équipe [10.5 profil] : ouvert depuis l'avatar en bas du menu (menu du profil : Mon profil, Se déconnecter) : photo, prénom, nom, téléphone, e-mail, mot de passe, Se déconnecter.

## 9. Sécurité

### 9.1 Secrets
- **Le token du bot est stocké côté serveur, jamais affiché publiquement.** Même règle pour le jeton WhatsApp, la clé Resend, la clé serveur Supabase, les clés VAPID privées et les clés de Clovi chez l'agrégateur : variables d'environnement Vercel côté serveur seulement, jamais dans le code, jamais dans le navigateur, jamais dans un journal.
- Clés des comptes marchands des écoles : chiffrées dans **Supabase Vault** ; la table ne garde que la référence du secret et l'identifiant masqué (« 5864 ••• 221 »). Une fois enregistrée, une clé n'est plus jamais affichée (le champ montre « •••• » et « Remplacer »). Seules les fonctions serveur de paiement la lisent.
- La clé serveur Supabase n'est utilisée que dans `src/server/` (vérification à chaque étape : `grep` dans le code client).

### 9.2 Images envoyées (logo, photo de profil, capture du support)
- Le type réel du fichier est vérifié **par son contenu** (signature binaire, paquet `file-type`), pas par son nom ni par le type annoncé par le navigateur. Accepté : PNG, JPEG, WEBP. **SVG refusé**, comme tout autre format.
- L'image est **ré-encodée côté serveur** avec `sharp` (en WEBP, taille maximale 1024 px de côté, 512 px pour logo et photo) : cela retire tout code caché et toutes les métadonnées (EXIF, position GPS).
- Taille maximale : 2 Mo (logo, photo), 5 Mo (capture du support), vérifiée côté serveur aussi.
- **Stockage séparé, en lecture seule** : espace Supabase Storage `images-publiques` (lecture publique, écriture seulement par le serveur après ré-encodage), jamais dans le dossier du code de l'appli. Nom de fichier aléatoire, jamais celui de l'utilisateur. Captures du support : espace privé.
- Servies avec `Content-Type` image et `X-Content-Type-Options: nosniff`.

### 9.3 Autres fichiers
- Espace privé `documents` : imports, reçus PDF, factures PDF, exports, captures. Accès seulement par le serveur ou par une adresse signée de courte durée (5 min).
- Reçu public `/r/<jeton>` : jeton de 22 caractères aléatoires (environ 128 bits), aucun numéro devinable dans l'adresse.
- Imports : lus par le serveur, jamais exécutés ; formules Excel ignorées (valeurs seules) ; exports protégés contre les formules piégées (partie 6.2).

### 9.4 Liens de paiement et pages publiques
- Jeton de famille : 12 caractères base62 aléatoires (crypto), unique ; valable toute l'année scolaire ; régénérable par l'école (ancien lien désactivé).
- Limite de fréquence sur `/p/*` et `/r/*` (règle du pare-feu Vercel : 60 requêtes par minute et par adresse IP) pour empêcher de deviner des jetons.
- La page parent ne montre que : nom et logo de l'école, contact de l'école, civilité et nom du parent, prénoms et classes des enfants, échéances. Jamais d'autre famille, jamais de numéro de téléphone du parent.
- Le montant payé est toujours recalculé par le serveur à partir des échéances.

### 9.5 Webhooks
- CinetPay : jeton HMAC `x-token` vérifié, puis statut toujours revérifié par l'API (8.4).
- WhatsApp : signature `X-Hub-Signature-256` vérifiée avec `WHATSAPP_APP_SECRET` ; vérification initiale avec `WHATSAPP_VERIFY_TOKEN`.
- Tous : contenu enregistré dans `webhooks_recus`, traitement idempotent, réponse rapide (200) puis traitement.

### 9.6 Comptes et sessions
- Mots de passe : 8 caractères minimum ; protection Supabase contre les mots de passe connus divulgués activée.
- Lien de réinitialisation : 1 h. Invitation : 7 jours, à usage unique (seule l'empreinte du jeton est stockée).
- Limite de tentatives de connexion (réglage Supabase Auth).
- En-têtes : `Content-Security-Policy` stricte, `Strict-Transport-Security`, `X-Frame-Options: DENY` (sauf la page parent si besoin), `Referrer-Policy: strict-origin-when-cross-origin`.
- Actions serveur : chaque action vérifie la session ET le droit (`droit(...)`) avant d'écrire, même si l'écran a masqué le bouton.

### 9.7 Données
- Isolation par école : RLS (partie 5.2) + tests automatiques.
- Sauvegarde quotidienne (Supabase Pro, 7 jours) ; avant chaque mise en ligne d'un changement de base : sauvegarde manuelle (procédure, étape 10).
- Journal des actions non modifiable, mode assistance compris.
- Données personnelles des parents et élèves : seulement ce qui sert au recouvrement ; suppression à la fermeture du compte (30 jours) ou 12 mois après la fin de l'abonnement.
- Consentement : avant le mode automatique, l'école confirme que les parents acceptent ses messages ; « STOP » arrête les relances d'une famille.

---

## 10. Étapes de construction et prompts prêts à copier

### 10.1 Comment travailler
- Une étape = une branche Git (`etape-01-socle`, `etape-02-base`…), un prompt, puis un test contre les critères du PRD avant de passer à la suivante.
- Toujours sur l'environnement de démo d'abord (procédure, étape 10).
- Les prompts sont en français. Chaque prompt commence par le même **rappel commun** : il est recopié dans chaque prompt pour qu'il se suffise à lui-même.
- Si un test échoue, demander à Claude Code le prompt de correction, sans changer d'étape.
- Après chaque étape : vérifier qu'aucune valeur en dur n'a été ajoutée (aucune couleur brute, aucun `dark:` de couleur, aucun composant restylé dans un écran).

**Rappel commun (à garder en tête de chaque prompt)**
```
Projet Clovi : SaaS de recouvrement des frais scolaires (écoles privées d'Afrique de l'Ouest, FCFA sans décimales, français, fuseau du pays de l'école). Clovi ne touche jamais l'argent.
Avant de commencer, lis CLAUDE.md, docs/SPEC.md (la spec), docs/REGLES-DESIGN.md et DESIGN.md. La référence visuelle est le prototype validé (dossier prototype/ ou https://claude.ai/artifact/RFb7LW8HeCJwdKYxUVs2oM) : reproduis les écrans tels qu'ils sont.
Règles : utilise la skill shadcn ; un composant shadcn avant tout balisage maison ; composants partagés de src/components/produit ; variables du thème seulement (aucune couleur, police ou taille en dur, aucun dark: de couleur) ; montants et dates par src/lib/format.ts ; toute écriture d'argent passe par une fonction SQL ; RLS sur chaque table ; aucun texte visible avec « · » ou un tiret long ; le nom de l'appli n'apparaît pas dans les libellés.
Travaille sur la branche indiquée, écris les migrations dans supabase/migrations, ajoute les tests demandés, et termine par un résumé : ce qui est fait, ce qui reste, comment tester.
```

### 10.2 Étape 0 : préparation (à faire par YAWO, sans prompt)
1. Créer le dépôt GitHub `clovi` (privé).
2. Créer 2 projets Supabase, région Paris : `clovi-demo` (offre gratuite pour commencer) et `clovi-prod` (offre Pro, pour les sauvegardes quotidiennes).
3. Créer le projet Vercel relié au dépôt ; domaine `clovi.online` ; région des fonctions Paris.
4. Créer le compte Resend et valider le domaine `clovi.online` (enregistrements DNS).
5. CinetPay : identifiants de test (démo) ; plus tard, compte marchand de Clovi pour les abonnements.
6. Telegram : créer le bot avec BotFather, garder le jeton (il ira seulement dans Vercel), créer le groupe du support et noter son identifiant.
7. WhatsApp Cloud API (pour le mode automatique, plus tard) : application Meta, compte WhatsApp Business, numéro de test, puis numéro vérifié quand l'entreprise est créée.
8. Mettre dans le dépôt : `docs/SPEC.md` (ce fichier), `docs/REGLES-DESIGN.md`, `DESIGN.md`, `CLAUDE.md` (fournis), et le dossier `prototype/`.

**Contenu de `CLAUDE.md`** (fourni à part, à la racine du projet)
```
# Clovi

SaaS de recouvrement des frais scolaires. Spec : docs/SPEC.md. Charte : DESIGN.md. Règles d'interface : docs/REGLES-DESIGN.md. Écrans de référence : prototype/ (prototype cliquable validé).

## Toujours
- Lire docs/SPEC.md avant toute étape, et docs/REGLES-DESIGN.md + DESIGN.md avant tout changement d'interface.
- Utiliser la skill shadcn. Ajouter les composants avec `pnpm dlx shadcn@latest add`, jamais à la main.
- Un composant shadcn avant tout balisage maison ; composants produit dans src/components/produit.
- Variables du thème seulement : aucune couleur brute, aucun dark: de couleur, aucune taille ou police en dur dans un écran.
- Montants, dates, téléphones : src/lib/format.ts. Montants en bigint FCFA, multiples de 5.
- Argent (paiements, affectations, reçus, numéros) : seulement par les fonctions SQL. Jamais de calcul d'argent dans le navigateur.
- RLS sur toutes les tables ; la clé serveur Supabase seulement dans src/server.
- Secrets (jetons WhatsApp, Telegram, Resend, agrégateur) : variables d'environnement serveur. Le token du bot est stocké côté serveur, jamais affiché publiquement.
- Images : type vérifié par le contenu, ré-encodage serveur avec sharp, SVG refusé, stockage séparé en lecture seule.
- Textes visibles en français, sans « · » ni tiret long, sans le nom de l'appli dans les libellés.
- Une étape = une branche. Tests Vitest pour les calculs, Playwright pour les parcours.

## Une fois l'appli en ligne (procédure, étape 10)
- Trier chaque demande en Texte, Design, Bug, Amélioration, Nouvelle fonctionnalité, Données ; une catégorie par commit ; Données d'abord et seule.
- Démo d'abord, puis production. Sauvegarde de la base avant tout changement de Données.
- Version X.Y.Z dans le menu du profil. Écrire chaque changement dans docs/JOURNAL.md.
```

### 10.3 Les étapes

#### Étape 1 : socle, thème, composants, coquille, connexion
- **Construit** : le projet, le thème, la bibliothèque de composants, la coquille (menu école et admin, panneau figé avec barre compacte au défilement, menu réduit, menu du profil, cloche vide), la connexion, le mot de passe oublié, l'acceptation d'invitation, la page « Créer un compte école », `format.ts`.
- **Écrans** : [1.1] coquille, [1.2] connexion, [1.3] invitation, [1.5] menu du profil, [1.6] composants communs.
- **PRD** : §6.1 (connexion, mot de passe oublié 1 h, menu du profil), §6.13, §9.
- **Terminé quand** : `shadcn info` montre la base Base UI, le style rhea et lucide ; les champs sont blancs à contour fin ; la page `/dev/composants` montre tous les composants produit en clair et en sombre ; la connexion ouvre l'Accueil vide ; aucune couleur en dur (`grep`).
```
[Rappel commun]
Branche : etape-01-socle.
1. Crée le projet : pnpm dlx shadcn@latest init --base base --preset rhea --template next ; puis pnpm dlx skills add shadcn/ui. Vérifie avec shadcn info (base Base UI, icônes lucide).
2. Applique DESIGN.md au fichier de thème créé par init (seul fichier de thème) : toutes les variables claires et sombres, --success/--warning/--info à la façon shadcn, et les variables Clovi de docs/SPEC.md §7.1 (cycles, assistance, sidebar-admin, formules, card-flat). Police Geist et Geist Mono.
3. Ajoute les composants shadcn de la §7.2. Remets les champs en fond blanc à contour fin (§7.1, liste des composants à retoucher) et ajoute les variantes de Badge (success, warning, info) et de Button (gris pour les actions groupées) dans les composants eux-mêmes.
4. Construis les composants produit de la §7.3 qui ne dépendent pas des données (Coquille, EnTetePage avec BarreCompacte, ChiffresEnLigne, BarreOutils, PilulesFiltres, TableauDonnees, PaginationFlottante, FicheMiseEnPage, ProchaineAction, Historique, BadgeStatut avec la table §7.4, ChampMontant, ChampDate, ChampTelephone, AideChamp, CartesChoix, FenetreFluide, ZoneDepot, ImageCliquable, EtatVide, Chargement) et une page /dev/composants qui les montre tous (visible seulement en démo).
5. Coquille comme le prototype : menu 216 px, texte 14 px / 20 px, survol léger et actif marqué, menu réductible avec infobulles, recherche sous le logo (la fenêtre Ctrl K viendra à l'étape 11), modules dans l'ordre Accueil, Élèves, Frais, Paiements, Relances (compteur), Reçus, Rapports, puis Paramètres et profil (avatar + nom seul) en bas ; contenu dans un panneau blanc arrondi qui seul défile ; le grand titre défile et la barre compacte (icône + titre en petit, trait dessous) apparaît en haut du panneau une fois le titre passé (§7.1). Variante admin (menu indigo foncé, logo inversé).
6. Écris src/lib/format.ts et src/lib/constantes.ts selon §6.2 avec des tests Vitest (montants, dates, téléphones, abrégés 3.16, pourcentages, points).
7. Supabase Auth avec @supabase/ssr : connexion [1.2], mot de passe oublié (lien valable 1 h) et nouveau mot de passe, page d'invitation [1.3] (l'acceptation sera branchée à l'étape 3), page Créer un compte école (au modèle de [1.2] : nom de l'école, pays, prénom, nom, e-mail, mot de passe). Messages d'erreur de la §4.
8. Menu du profil : Mon profil, Changer d'école (affiché seulement si la personne a plusieurs écoles), Aide, Se déconnecter ; numéro de version discret.
9. En-têtes de sécurité de la §9.6.
Ne touche pas : aucune table métier (étape 2).
Vérifie : page /dev/composants en clair et en sombre ; connexion et mot de passe oublié avec un compte de test ; grep des couleurs brutes et de "dark:" dans src/app et src/components/produit = 0.
```

#### Étape 2 : base de données et droits
- **Construit** : toutes les tables de la partie 2, les vues, les fonctions de droit, RLS, compteurs, journal, déclencheurs, données de démo.
- **PRD** : §2, §3, §5, §9 (isolation, journal).
- **Terminé quand** : migrations appliquées sur la démo ; tests RLS verts ; données de démo chargées (l'école « Groupe scolaire Les Étoiles » du prototype).
```
[Rappel commun]
Branche : etape-02-base.
1. Écris les migrations SQL de toutes les tables de docs/SPEC.md partie 2 (types, obligatoires, contraintes, index, colonnes générées montant_du et reste_du, déclencheur modifie_le), extensions pg_cron, pg_net, pg_trgm, unaccent, supabase_vault.
2. Fonctions de droit de la §5.2 : est_equipe, en_assistance, droit(ecole, module, niveau), ecole_ecrivable. Active RLS sur toutes les tables avec les politiques de la §5.2. Aucune écriture directe sur paiements, affectations, recus, echeances, compteurs.
3. Fonction prendre_numero(ecole, type, annee) sur la table compteurs (update … returning, dans la transaction de l'appelant), sans séquence Postgres. Tests : 2 appels concurrents donnent 2 numéros qui se suivent ; une transaction annulée ne consomme pas de numéro.
4. Déclencheur « 2 administrateurs maximum » et « dernier administrateur » (§4).
5. Table journal : aucune politique UPDATE ni DELETE. Fonction ecrire_journal(action, objet, avant, apres) qui remplit acteur_id et assistance_id.
6. Vues v_echeances (statut §3.8 avec aujourd'hui dans le fuseau de l'école), v_eleves (§3.9 : statut, sans_contact, en_pause, du_a_ce_jour, reste_du), v_familles, v_paiements.
7. Données de démo (supabase/seed.sql) reprenant le prototype : école Les Étoiles (Togo), 4 cycles, 21 classes, familles Mensah (3 enfants), Adjovi, Lawson, Tetteh…, frais Scolarité (3 tranches), Inscription, Cantine et Transport (mensuels), Tenue. Un seul jeu cohérent : les chiffres doivent se recouper d'un écran à l'autre (le nombre d'élèves En retard de la liste = celui de l'Accueil ; les parents d'un envoi = ceux de ses résultats ; l'encaissé de l'Accueil = celui des Rapports). Inclure au moins un élève sans contact, un parent en pause, un paiement à vérifier, un paiement en double et un reçu non envoyé, pour que chaque vue et chaque pastille ait un cas.
8. Tests (Vitest + client Supabase) : un utilisateur de l'école A ne lit ni n'écrit rien de l'école B ; un membre « Voir » n'écrit rien ; une école en lecture seule n'écrit rien ; l'équipe sans session d'assistance ne lit rien d'une école.
Ne touche pas : les écrans (sauf brancher la coquille sur l'école courante par le slug de l'adresse).
Vérifie : supabase db reset puis tests verts.
```

#### Étape 3 : Paramètres et images sécurisées
- **Écrans** : [2.1] à [2.9], [2.4] avec la ligne Rapports.
- **PRD** : §6.1 (membres, invitations, permissions, images), §6.7 (5 rappels, textes imposés, mode d'envoi), §6.5 (payer enfant par enfant), §6.10 (année, classes), §6.11 (abonnement côté école), §6.13.
- **Terminé quand** : une invitation envoyée est acceptée et le membre ne voit que ses modules ; un fichier SVG renommé en .png est refusé ; changer le 2e rappel de 3 à 2 jours fait passer « J-3 » à « J-2 » dans tous les écrans ; choisir une version change l'aperçu, qui montre le gras.
```
[Rappel commun]
Branche : etape-03-parametres.
Construis Paramètres comme le prototype : menu principal réduit en icônes, menu des sections à côté ; formulaires 760 px, sections à tableau ou à colonnes 1120 px ; un bouton Enregistrer par section en bas à droite ; « Abandonner les modifications ? » en quittant ; interrupteurs appliqués tout de suite.
1. Mon profil [2.1] : prénom, nom, téléphone, e-mail, changement de mot de passe, photo (ImageCliquable).
2. École [2.2] : logo, nom, pays (devise et fuseau déduits), adresse, contact affiché aux parents, identifiants légaux en liste libre (IdentifiantsLegaux, §2.3) ; Zone dangereuse « Fermer le compte » (confirmation en tapant le nom, §8.12).
3. Images (logo, photo) : route serveur qui applique docs/SPEC.md §9.2 mot pour mot : type réel vérifié par le contenu (file-type), ré-encodage sharp en WEBP, SVG refusé, 2 Mo, nom aléatoire, espace images-publiques en lecture seule. Tests : un SVG, un HTML renommé .png et une image avec EXIF.
4. Membres et accès [2.3] et Inviter [2.4] : e-mail + niveau par module (Accueil, Élèves, Frais, Paiements, Relances, Reçus, Rapports ; Paramètres réservé à l'administrateur) ; e-mail d'invitation (Resend) valable 7 jours ; acceptation [1.3] ; 2 administrateurs maximum ; transfert du rôle ; ⋯ Modifier les accès, Renvoyer l'invitation, Retirer. Le menu masque les modules sans accès et les écrans masquent les boutons en « Voir ».
5. Relances [2.5, 2.5 auto] : mode Manuel / Automatique (automatique demande la case de consentement des parents), Réessayer un envoi échoué, Me prévenir des échecs ; en mode Manuel seulement, encadré gris sous le choix du mode : « Connectez le WhatsApp de l'école sur cet ordinateur (application WhatsApp ou WhatsApp Web), pour ne pas envoyer les relances depuis un numéro personnel. » Liste des **5 rappels fixes** (créés avec l'école, §2.3 ; pas de bouton Ajouter, pas de fenêtre) en tableau : pastille J-x calculée + nom + lien « Texte : version N » (ouvre [2.6] sur ce rappel) | Moment (Avant l'échéance, Le jour même, Après l'échéance) | Jours (désactivé le jour même) | Heure (24 h) | interrupteur Actif. Changements appliqués tout de suite ; avertissement si deux rappels actifs tombent le même jour (§4) ; aide « Le libellé (J-7, J0, J+7…) se met à jour partout dans Clovi, historique et rapports compris. » Puis jours d'envoi, pause des vacances (du, au). Écris src/secteur-ecole/rappels.ts (libelleRappel, phrase longue) avec ses tests.
6. Modèles de messages [2.6] : 3 colonnes. À gauche, la liste des 5 rappels (nom, « Avant l'échéance, v2 » ou « Coupé », pastille J-x) puis Confirmation. Au milieu, le rappel choisi (nom, pastille, « 3 jours avant l'échéance, à 08:00 ») et ses 3 versions Clovi en cartes radio (`ChoixVersion`) : texte en lecture seule, balises en pastilles grises au nom lisible ; aide « Les textes ne se modifient pas. Les éléments sur fond gris sont remplis automatiquement pour chaque parent. » À droite, l'aperçu chez le parent avec un vrai parent de l'école, montant et date en gras, lien bleu souligné non gras, heure du rappel. Le choix s'enregistre tout de suite. Écris src/moteur/messages.ts (rendu §8.5) avec ses tests (1, 3 et 6 enfants, nom vide, sans compte marchand, 1 024 caractères au plus, les 12 textes Clovi).
7. Paiement [2.7] : agrégateur, identifiant du site, clé API (chiffrée dans Vault, jamais réaffichée), bouton de test de liaison, modes acceptés, Payer enfant par enfant, préfixe et prochain numéro de reçu (§4).
8. Année scolaire [2.8] : nom, dates, cycles avec couleur, classes par cycle (ajouter, renommer, ordre, classe suivante) ; « Préparer l'année suivante » reste désactivé jusqu'à l'étape 12.
9. Abonnement [2.9] : formule selon le nombre d'élèves, prochaine facture (ou « Accès à vie »), liste des factures (PDF à l'étape 13), sans moyen de paiement enregistré.
Tout est journalisé (ecrire_journal).
Vérifie (Playwright) : invitation puis connexion du membre ; membre « Voir » sans boutons ; image piégée refusée ; compteur 500.
```

#### Étape 4 : Élèves et parents
- **Écrans** : [4.1], [4.2], [4.3], [4.4], [4.7] ; fenêtres Modifier, Changer de classe, Archiver, Supprimer, Pause des relances ; états vides.
- **PRD** : §6.3.
- **Terminé quand** : les critères §6.3 passent ; un même numéro regroupe les enfants sous un même parent.
```
[Rappel commun]
Branche : etape-04-eleves.
1. Liste [4.1] au modèle des listes : chiffres en ligne (élèves actifs, à jour, en retard, dû à ce jour), colonne « Dû à ce jour (FCFA) », mention « Aucun numéro » dans Contact, icône pause à côté du nom (§3.9) avec évolution ; vues par statut avec compteurs ; recherche ; Filtres (cycle, classe, montant) en pilules ; colonnes Élève (matricule dessous), Classe (point du cycle), Contact (nom du parent, téléphone dessous ; « - » si sans contact), Montant (FCFA), Reste dû (FCFA), Statut, Action ; ligne Total ; 50 lignes ; ⋯ Modifier, Archiver, Supprimer ; clic = fiche ; ⋯ de l'en-tête : Exporter, Importer (l'import vient à l'étape 6).
2. Sélection [4.2] : barre d'actions grises avec icônes : Envoyer une relance (active à l'étape 9), Mettre en pause, Exporter.
3. Ajouter [4.4] (fenêtre) : prénom, nom, classe, matricule (facultatif, sinon MAT-NNNN), contact (lien, civilité, nom, WhatsApp avec l'aide « (i) Ce numéro appartient à Kodjovi Mensah. » si le numéro existe, e-mail facultatif). Même numéro = même parent.
4. Fiche élève [4.3] et fiche parent [4.7] (titre = nom du parent) au modèle des fiches (§7.3) : chiffres de l'année, Prochaine action, échéances (vides tant que l'étape 5 n'est pas faite), historique, colonne droite (contact, autre parent, frères et sœurs, scolarité, remises, notes). Autres actions : Modifier, Ajouter une remise (étape 5), Pause des relances, Changer de classe, Relevé PDF (étape 7), Archiver, Supprimer. Fiche parent : copier le lien de paiement (étape 8), « Détacher de ce parent » pour un enfant.
5. Règles §3.5 et §4 : supprimer impossible s'il y a un paiement ; archiver = départ ; changer de classe ; nom du contact vide → civilité dans les messages.
6. Statuts calculés par v_eleves (§3.9). Exports Excel de la vue affichée (§6.2).
Vérifie (Playwright) : ajout de deux enfants au même numéro → un seul parent ; suppression refusée avec paiement (après l'étape 7) ; filtres et pagination.
```

#### Étape 5 : Frais, échéances et remises
- **Écrans** : [5.1], [5.2 (1/3) à (3/3)], [5.3], [5.4] ; question « Échéances déjà passées » ; inscription d'élèves à un frais « inscrits ».
- **PRD** : §4 règles 1, 2, 11, 12, 13 ; §6.4.
- **Terminé quand** : les tests de calcul de la partie 3 passent en TypeScript et en SQL avec les mêmes exemples.
```
[Rappel commun]
Branche : etape-05-frais.
1. src/moteur/calculs.ts et fonctions SQL équivalentes : multiple de 5 (§3.1), montant par classe (§3.2), tranches (§3.3), remises (§3.4), mensuel (§3.6), reste dû (§3.7). Tests avec les exemples de la spec (100 000 en 3 → 33 330, 33 330, 33 340 ; 450 000 en 40/30/30 ; remise 10 % ; jour 31 → 30/11 et 28/02).
2. Fonction SQL generer_echeances(frais | eleve) selon §3.5, dans une transaction, journalisée.
3. Liste des frais [5.1] (colonnes Frais, Classes, Échéances, Élèves, Attendu, Recouvré, Statut, Action ; chiffres en ligne : attendu, encaissé, taux, remises).
4. Créer un frais [5.2] en 3 étapes dans une seule FenetreFluide, retour par la flèche du titre : (1) nom, type (pré-remplit les choix), qui paie (toutes, certaines classes par cycle ou une par une, élèves inscrits), comment (une fois, tranches, chaque mois) ; (2) Tarif : Unique | Par cycle | Par niveau | Par classe, groupes de classes libres en pastilles, « Ajouter un groupe de classes », contrôle « Les 21 classes ont un montant » qui bloque et nomme les classes manquantes ; (3) tranches (nom avec « ex. Tranche 1 », échéance ChampDate, part en %, total 100 %, exemple calculé pour une classe) ou mois cochés + jour du paiement (1 à 31) avec l'aide d'une ligne. Si des échéances sont passées : question « Déjà réglées avant Clovi | À encaisser » (§11 point 6).
5. Détail d'un frais [5.3] au modèle des fiches : chiffres, prochaine action (ex. « Tranche 2 : 64 élèves en retard » avec Voir les élèves et Relancer les 64), tranches avec attendu, encaissé, recouvré, statut ; montants par classe ; remises ; élèves concernés (pour un frais « inscrits » : Ajouter des élèves, Retirer). Modifier : confirmation qui annonce les échéances mises à jour (§3.5). Archiver si paiements, sinon supprimer.
6. Ajouter une remise [5.4] : élève, frais, pourcentage ou montant, motif ; montant avant, remise, nouveau montant ; refus au-delà du montant.
Vérifie : création des 5 frais du prototype ; ajout d'un élève en cours d'année (échéances futures + question pour les passées) ; changement de classe ; départ.
```

#### Étape 6 : Import des élèves
- **Écrans** : [4.5], [4.6], [4.6 bis].
- **PRD** : §6.2.
```
[Rappel commun]
Branche : etape-06-import.
Construis l'import en 3 étapes selon docs/SPEC.md §8.11 et les écrans [4.5] (fenêtre Fichier, « Télécharger le modèle »), [4.6] (Associer les colonnes : colonne du fichier, exemple, champ, Reconnue/Ignorée, obligatoires), [4.6 bis] (résumé discret sur une ligne, lignes à revoir seules et corrigeables, ⋯ Ignorer la ligne, bandeau des impayés de l'an dernier avec « Choisir les élèves » qui déplie la liste à cocher, aucun coché par défaut).
Lecture côté serveur avec SheetJS (paquet officiel de cdn.sheetjs.com), 5 Mo, 5 000 lignes, .xlsx/.xls/.csv ; valeurs seulement (formules ignorées). Indicatif du pays ajouté ; même numéro = même famille (aussi avec les familles existantes) ; élèves sans contact importés avec le statut Sans contact. Import en une transaction, puis generer_echeances pour les frais existants, reliquats pour les élèves cochés, historique de l'école.
Vérifie avec 3 fichiers de test : propre (418 lignes), en désordre (colonnes mélangées, en-têtes accentués, numéros sans indicatif, doublons, classes inconnues), trop gros (5 001 lignes).
```

#### Étape 7 : Paiements et reçus (saisie manuelle)
- **Écrans** : [6.1], [6.2], [6.2 bis], [6.3], [6.3 auto], [6.5], [8.1], [8.1 bis], [8.2], [8.3], [8.4] ; fenêtre « Paiement en double » ; relevé PDF de l'élève.
- **PRD** : §4 règles 3 à 6 ; §6.6 ; §6.8.
- **Terminé quand** : numéros de reçus sans trou (test de 100 paiements concurrents) ; annulation qui remet l'échéance à son statut ; reçu ANNULÉ hors des totaux.
```
[Rappel commun]
Branche : etape-07-paiements.
1. Fonctions SQL (seules à écrire l'argent) : enregistrer_paiement, confirmer_paiement, rejeter_paiement, annuler_paiement, decider_doublon, appliquer_paiement (affectations + montant_paye). Elles vérifient le droit, prennent les numéros PAI et REC avec prendre_numero dans la même transaction, créent le reçu (contenu figé jsonb), écrivent l'historique et le journal. Règles docs/SPEC.md §8.4 (manuel, à vérifier, doublon, annulation réservée à l'administrateur, référence unique, partiel seulement en manuel, multiple de 5, pas de trop-perçu).
2. Liste [6.1] : chiffres en ligne (encaissé, paiements, par mobile money, payé après relance) ; colonnes Date (heure dessous), Parent (élèves dessous), Pour, Mode, Montant (FCFA), Statut, Action ; ligne annulée grisée, montant barré ; vues Tous, À vérifier, En attente, Annulés ; bouton « + Paiement ».
3. Détail [6.2] au modèle de la page Commande de Shopify : numéro, statut, date et origine ; échéances payées par élève ; bloc Payé (Sous-total, Remise s'il y en a une, Total, Payé, Solde) ou À vérifier [6.2 bis] avec Rejeter / Confirmer le paiement ; historique ; à droite parent, notes, transaction, reste dû du parent, origine du paiement. Boutons : Renvoyer le reçu, Autres actions (Annuler le paiement).
4. Enregistrer un paiement [6.3] (fenêtre, aide selon le mode, §8.4), vérification d'un paiement direct dans [6.2 bis] (plus d'écran séparé), Annuler [6.5] (motif obligatoire), Paiement en double (Remboursé par l'école | Affecter à l'échéance suivante).
5. Reçus : PDF avec @react-pdf/renderer exactement selon docs/SPEC.md §8.15 (identifiants légaux de l'école, tableau élève/classe/désignation/montant, remises sur leur ligne, montant en lettres, situation après paiement, tampon PAYÉ ou ANNULÉ à gauche des totaux, QR de vérification, « Émis avec Clovi ») ; Télécharger ouvre la VueDocument [Rc-PDF] ; route publique /r/<jeton> ; module Reçus [8.1] (sans chiffres en haut, sans bouton de création, bandeau fermable « 1 reçu non envoyé » avec Renvoyer), sélection [8.1 bis], aperçu [8.2] (Renvoyer, Télécharger, lien vers le paiement), reçu annulé [8.3], état vide [8.4].
6. En mode manuel, « Envoyer le reçu » ouvre WhatsApp (wa.me) avec le modèle Confirmation et le lien du PDF, puis marque Envoyé. (L'envoi automatique viendra à l'étape 10.)
7. Relevé PDF d'un élève (fiche élève, Autres actions).
Tests : 100 confirmations concurrentes → REC-…-0001 à 0100 sans trou ; annulation → échéance revenue à son statut, reçu ANNULÉ, totaux sans lui ; référence en double refusée ; doublon détecté.
```

#### Étape 8 : page de paiement du parent et agrégateur
- **Écrans** : [9.1], [9.1 bis], [9.1 ter], [9.2], [9.3], [9.4].
- **PRD** : §6.5 ; §6.6 (confirmation automatique, revérification horaire).
- **Terminé quand** : un paiement de test CinetPay de bout en bout crée le reçu et le message ; la même notification reçue 3 fois ne crée qu'un paiement.
```
[Rappel commun]
Branche : etape-08-page-parent.
1. Interface src/moteur/agregateurs/ (initier, verifier, verifierNotification) et l'implémentation CinetPay : POST https://api-checkout.cinetpay.com/v2/payment (montant multiple de 5, XOF, notify_url, return_url, channels ALL, metadata) et POST https://api-checkout.cinetpay.com/v2/payment/check. Clés de l'école lues dans Vault côté serveur seulement.
2. Liens de paiement : un jeton de 12 caractères base62 par famille et par année (§9.4), créé avec la famille ; « Copier le lien du parent » sur la fiche parent.
3. Page /p/<jeton> pensée pour le téléphone (carte centrée sur ordinateur) selon §8.4 : école, enfants, échéances ≤ aujourd'hui + 30 jours, En retard d'abord, tout coché, total sur le bouton ; mode « Montant à payer » si Payer enfant par enfant est désactivé ; « Paiement en cours » 15 min ; pages Paiement reçu (télécharger le reçu), Rien à payer, Paiement échoué (Réessayer, Changer de moyen), En cours de confirmation ; sans compte marchand : pas de bouton Payer. Enregistre l'ouverture du lien.
4. Webhook /api/webhooks/cinetpay selon §8.4 et §9.5 (GET 200, x-token HMAC, webhooks_recus, revérification par l'API, idempotence avec verrou, montant différent → à vérifier, attente opérateur → en attente).
5. Tâche reverifier-paiements (toutes les heures, Supabase Cron + pg_net vers /api/taches, secret TACHES_SECRET) ; après 48 h → échoué.
6. Règle « aucune relance pendant 24 h sur une échéance en attente » exposée au moteur des relances.
7. Limite de fréquence sur /p et /r.
Vérifie en mode test CinetPay : paiement accepté, refusé, abandonné ; notification rejouée 3 fois ; montant modifié dans la notification (doit être ignoré).
```

#### Étape 9 : Relances, mode manuel
- **Écrans** : [7.1], [7.1 bis], [7.2], [7.3], [7.4], [7.4 bis], [7.5], [7.6], [7.7] ; bannière de l'Accueil.
- **PRD** : §6.7 (critères du mode manuel et communs) ; règle 8.
```
[Rappel commun]
Branche : etape-09-relances-manuel.
1. Moteur src/moteur/relances.ts + tâche preparer-relances (toutes les 15 min, idempotente) selon docs/SPEC.md §8.2 mot pour mot : jours d'envoi (report au prochain jour coché), pause des vacances, échéances visées par moment, filtres (payé, pause, ne plus relancer, contact, paiement en attente < 24 h), un message par famille et par jour, rappel le plus prioritaire, Remplacée, Inutile, re-vérification avant l'envoi.
2. File d'envoi (file_envois) et tâche traiter-file (chaque minute, lots de 50, for update skip locked) pour les e-mails (Resend), le push et Telegram ; relance par e-mail quand le contact n'a pas WhatsApp.
3. Écrans : Relances par frais [7.1] (bannière « 23 relances à envoyer aujourd'hui » avec Voir et envoyer ; chiffres en ligne ; colonnes Frais, Rappels, Prochain envoi, Envoyées, Payé après relance, Statut) ; Ajouter des relances à un frais [7.1 bis] (seuls les frais sans relances) ; Relances d'un frais [7.2] (Mettre en pause, envois par date) ; Résultats d'un envoi [7.3] (Parents, Envoyées, Lien ouvert, Payé ; vues ; Relancer par groupe : lien ouvert sans payer, tous les sans paiement) ; À envoyer aujourd'hui [7.4] groupée par envoi avec totaux ; sélection [7.4 bis] (Envoyer, Mettre en pause, Passer) ; fenêtre Envoyer puis suivante [7.5] (ligne grise en haut : « Envoyez depuis le WhatsApp de l'école connecté sur cet ordinateur, pas depuis un numéro personnel. » ; wa.me, « Parent 1 sur 23 », Passer, Mettre en pause) ; Mettre en pause un parent [7.6] (1 semaine, jusqu'à une date, sans fin ; motif) ; Rien à envoyer [7.7].
4. Attribution des paiements aux relances et chiffres (§3.12) ; ouverture du lien.
5. Notifications du mode manuel (§8.9) : cloche, e-mail du matin, push (Web Push + manifeste pour installer l'appli).
6. Action groupée « Envoyer une relance » de la liste des élèves (relance ponctuelle avec le texte du rappel choisi).
Tests Vitest du moteur avec des dates fixes : J-7 tombant un dimanche non coché ; vacances ; famille de 3 enfants avec 2 frais le même jour (un seul message) ; échéance payée entre la préparation et l'envoi (Inutile) ; relance d'hier non envoyée (Remplacée) ; paiement en attente depuis 3 h (Passée, raison).
```

#### Étape 10 : Relances, mode automatique (WhatsApp Cloud API)
- **Écrans** : [2.5 auto], [3.1 auto], [7.3 auto], [7.4 auto], [7.4 auto bis], [11.4 auto].
- **PRD** : §6.7 (mode automatique).
- **Terminé quand** : avec le numéro de test Meta, une relance part à l'heure, passe Envoyée, Reçue, Lue ; un numéro invalide passe en Échec et se corrige.
```
[Rappel commun]
Branche : etape-10-relances-auto.
1. Client WhatsApp Cloud API (src/moteur/canaux/whatsapp.ts) : envoi d'un modèle avec paramètres, jeton WHATSAPP_TOKEN côté serveur seulement.
2. Modèles Meta selon docs/SPEC.md §8.6 : script de l'équipe Clovi qui convertit et soumet les 12 textes Clovi (balises → {{n}}, balises voisines fusionnées, point final si le texte finit par une balise, étoiles autour du montant et de la date, pas de retour à la ligne dans les paramètres), suivi du statut (webhook message_template_status_update), visible dans l'administration ; une version non approuvée n'est pas proposée en automatique.
3. Tâche envoyer-relances (toutes les 5 min) : relances programmées dont l'heure est passée → file_envois, sauf si les envois sont suspendus.
4. Webhook /api/webhooks/whatsapp : vérification (verify token, signature X-Hub-Signature-256), statuts sent/delivered/read/failed → Envoyée/Reçue/Lue/Échec avec la raison traduite ; numéro sans WhatsApp → contacts.sans_whatsapp ; nouvelle tentative unique 2 h plus tard si le réglage est actif ; notifications d'échec.
5. Réponses des parents : réponse automatique une fois par 24 h avec le contact de l'école ; « STOP » → Ne plus relancer + notification (§8.3).
6. Écrans automatiques : Envois du jour [7.4 auto] (Suspendre les envois / Reprendre, statuts Lue, Reçue, Programmée, Échec), Corriger le numéro [7.4 auto bis] (corrige aussi la fiche, renvoie), Résultats [7.3 auto] (Reçues, Lues, Échecs ; Relancer : reçu sans ouvrir), ligne discrète de l'Accueil, message de confirmation et reçu envoyés tout seuls.
Vérifie avec le numéro de test Meta et 2 numéros de test : statuts, échec, correction, suspension puis reprise, STOP.
```

#### Étape 11 : Accueil, notifications et recherche globale
- **Écrans** : [1.1] mise en route, [1.4], [3.1], [3.1 auto], [3.1 bis], [3.1 ter], [3.2] ; recherche Ctrl K.
- **PRD** : §6.9 ; §6.1 (recherche, notifications).
```
[Rappel commun]
Branche : etape-11-accueil.
1. Accueil [3.1] façon Shopify, selon docs/SPEC.md §3.14 et §8.8 : bandeau du haut sans cartes (période, 4 chiffres Encaissé, Recouvrement, Reste à encaisser, En retard avec petite courbe et évolution §3.13, état « Compte actif » à droite) ; « Bonjour {prénom} ! » + phrase ; actions du jour en pastilles depuis la vue v_a_faire (3 au plus + « +N » qui ouvre un menu [3.1 bis] ; « Tout est à jour pour aujourd'hui. » [3.1 ter]) ; grand graphique de l'encaissé cumulé (période et période d'avant, infobulle au survol) ; 3 cartes Prochaines échéances, Derniers paiements, Parents en retard ; squelette de chargement [3.2] à la même disposition.
2. Mise en route [1.1] pour une école neuve, au modèle du nouvel accueil : « Bonjour {prénom} ! », « Bienvenue sur Clovi. Encore N étapes avant les premières relances. », carte centrée avec barre de progression et 4 étapes en lignes (Infos de l'école, Importer les élèves, Créer les frais, Activer le paiement), bouton de l'étape suivante ; pas de compteur dans le menu tant que rien n'est en place.
3. Chargement [3.2] : même mise en page que l'accueil ; les titres (« Bonjour {prénom} ! », « Encaissé au fil du temps », titres des 3 cartes, libellés du bandeau) s'affichent tout de suite, les valeurs, pastilles, graphique et lignes en Skeleton.
4. Notifications [1.4] : cloche avec un point, liste, lien vers l'objet, marquer comme lu.
5. Recherche globale (§8.14) : fonction SQL rechercher avec unaccent et pg_trgm ; fenêtre RechercheGlobale (Command) comme le prototype : Ctrl K / ⌘K, pastilles Élèves, Parents, Paiements, Reçus, Relances, Pages (admin : Écoles, Factures, Pages), « Rechercher dans {école} », résultats groupés, « Ouvrir ↵ », Échap ; seulement les modules accessibles.
Vérifie : chaque pastille apparaît et disparaît avec sa tâche, et la 4e passe dans « +N » ; recherche « etoiles » trouve « Étoiles » ; un membre sans Paiements ne trouve aucun paiement.
```

#### Étape 12 : Rapports, exports et nouvelle année scolaire
- **Écrans** : [11.1] à [11.5], [2.8] « Préparer l'année suivante ».
- **PRD** : §6.12 ; §6.10 ; règles 7 à 10.
```
[Rappel commun]
Branche : etape-12-rapports.
1. Fonctions SQL rapport_* (école, période, comparaison, cycle, frais, mode) qui renvoient exactement les chiffres des écrans : vue d'ensemble [11.1], Encaissements [11.2] (+ filtre par mode, mobile money par opérateur, par jour et par mois, prévisions à 30, 60 et 90 jours, espèces encaissées par membre et par jour, voir §11.1 point 21), Recouvrement [11.3] (par cycle, par classe avec le trait de la moyenne), Relances [11.4] (parcours, taux par rappel, délai ; en automatique Reçues, Lues, Échecs), Frais [11.5]. Formules docs/SPEC.md §3.10 à §3.13. Tests SQL avec les données de démo.
2. Écrans avec le composant Chart : en-tête (titre, Exporter) qui défile avec la barre compacte au défilement (§7.1), filtres qui défilent (période, Comparer à, cycle ou mode) en pilules avec croix ; un clic sur un bloc ou une ligne de ventilation ouvre la liste filtrée ; montants affichés seulement au survol sur les graphiques ; jamais « nombre, % » séparés par une virgule (le % dans une pastille grise à part).
3. Exporter : « Rapport PDF » (logo de l'école, titre, période, date d'export) et « Données Excel » ; l'export contient exactement ce qui est affiché. La période choisie est mémorisée.
4. Nouvelle année scolaire (§8.10) : fenêtre en 4 étapes au modèle de « Créer un frais » (Année, Classes et frais, Passage des élèves, Impayés) ; ancienne année en lecture seule et consultable (sélecteur d'année dans Rapports et fiches).
Vérifie : chiffres de [11.1] recalculés à la main sur un petit jeu de données ; passage d'une classe de test complet.
```

#### Étape 13 : Administration Clovi et abonnements
- **Écrans** : [10.0] à [10.6], Paramètres admin (Entreprise, Facturation, Équipes, Inviter, Notifications), Mon profil admin, Donner l'accès à vie, fiche école à vie, facture PDF ; fenêtres Créer une école, Changer de formule, Prolonger l'essai, Remise, Suspendre, Supprimer ; bandeaux lecture seule et suspendue.
- **PRD** : §6.11 ; §8.
```
[Rappel commun]
Branche : etape-13-admin.
1. Espace /admin réservé à est_equipe() (menu indigo foncé, logo inversé, même coquille).
2. Accueil admin [10.0] selon docs/SPEC.md §3.15 : filtre unique de période (Ce mois-ci, 3 derniers mois, Cette année, L'an dernier, Choisir des dates) + Exporter (Excel, PDF) ; 4 cartes card-flat (Écoles actives, Revenu mensuel (MRR) abrégé « 1,14 M FCFA », Nouvelles écoles, En retard de paiement) avec courbe remplie verte ou rouge, % et valeur d'avant, clic vers la liste ; Revenu au fil du temps en bâtons (semaines sur Ce mois-ci, mois sinon ; axe des montants ; survol d'un seul bâton avec son montant et celui d'avant) ; À surveiller ; Top 5 écoles ; Écoles par formule (anneau, couleurs --formule-1 à 4, total au centre, nombre et % en pastille, clic → Formules) ; Paiements récents (école, date et heure, montant).
3. Écoles [10.1] (statut À vie), fiche [10.2] (Ouvrir le compte, Autres actions : Changer de formule, Prolonger l'essai, Remise, Donner l'accès à vie, Renvoyer une facture, Suspendre, Supprimer ; historique commentable HistoriqueCommentable avec ecole_commentaires), accès à vie selon §8.12 (fonction donner_acces_a_vie, retrait), Formules et prix [10.3] (tranches d'élèves, prix, durée d'essai, délai avant suspension, moyens de paiement), Factures [10.4] (clic sur une ligne → facture PDF), Paramètres [10.5] selon §8.16 (Entreprise, Facturation, Équipes avec accès par menu §5.4, Notifications e-mail et Telegram), Mon profil depuis l'avatar, créer une école (pays, formule, fin d'essai).
4. Mode assistance [10.6] selon §5.3 : session, bandeau jaune or « Mode assistance » + Quitter, journal avec assistance_id, fin après 2 h, historique visible sur la fiche école.
5. Facturation et statuts (§8.12) : tâche quotidien-ecoles (factures, retard, suspension, fin d'essai, lecture seule ; rien pour une école en accès à vie), factures PDF selon §8.15 (modèle de YAWO, TVA, montant en lettres, infos copiées à l'émission, numéro FAC sans trou), lien de paiement de la facture par le compte CinetPay de Clovi, webhook des paiements de factures, bandeaux côté école ; tâche purge (30 jours, 12 mois).
Vérifie : école en essai → facture → suspension → paiement → active ; accès à vie à 0 FCFA → facture « Accès à vie » payée, plus aucune facture le mois suivant, jamais suspendue ; un membre « Aucun » sur Factures ne voit pas le menu Factures ; actions en assistance visibles dans le journal.
```

#### Étape 14 : Aide et support
- **Écrans** : [1.7], [1.7 bis], [1.7 ter], [10.7], [10.7 bis], [10.8].
- **PRD** : §6.14.
```
[Rappel commun]
Branche : etape-14-support.
Selon docs/SPEC.md §8.13 et les écrans du prototype :
1. Côté école (menu du profil > Aide) : « Mes demandes » (titre Aide + bouton Nouvelle demande, sans texte d'explication, sans onglets ; colonnes Demande + date, Type, Description, Réponses, Statut, Action ⋯ Voir la demande, Ajouter un message, Fermer la demande) ; Nouvelle demande (Type en cartes de choix, Description, Capture d'écran facultative avec les règles d'images §9.2 et 5 Mo ; contexte joint automatiquement) ; une demande (échanges, réponse).
2. Côté admin (menu après Factures) : Support avec onglets Ouverts (Nouveau, En cours) / Fermés (Résolu) et compteurs, Filtres type et statut, colonnes Ticket + date, Titre (école et demandeur dessous), Type, Description, Statut, Action ; fiche ticket (échanges, réponse, statut modifiable en haut, colonne École, Demandé par, Ticket, Joint automatiquement).
3. Notifications par la file d'envoi : Telegram à chaque nouveau ticket (le token du bot est stocké côté serveur, jamais affiché publiquement) ; e-mail « Vous avez une réponse à votre demande » avec un bouton vers la demande.
Vérifie : un ticket créé arrive sur Telegram ; une réponse arrive par e-mail et dans Mes demandes.
```

#### Étape 15 : finitions et revue avant la mise en ligne
```
[Rappel commun]
Branche : etape-15-finitions.
1. États sur chaque liste et page : les 3 cas vides (première fois, aucun résultat, rien sur la période), chargement en squelette, erreurs (toast rouge « Réessayer », page « Recharger », « Vous n'avez pas accès à cette page »).
2. Responsive : aucun défilement horizontal à 390 px ; listes en cartes de 3 ou 4 informations sur téléphone ; fenêtres en plein écran sur téléphone ; page parent parfaite sur téléphone.
3. Accessibilité : contraste 4,5, tout faisable au clavier, focus visible.
4. Revue de sécurité de docs/SPEC.md partie 9, point par point, avec la preuve (test ou capture) ; grep des secrets et de la clé serveur dans le code client ; tests RLS ; en-têtes.
5. Revue de la charte : grep des couleurs brutes, des dark: de couleur, des « · » et tirets longs dans les textes, du nom de l'appli dans les libellés.
6. Parcours Playwright de tous les critères QUAND … ALORS du PRD (§6.1 à §6.14), un fichier par module.
7. docs/JOURNAL.md initialisé, version 1.0.0 dans le menu du profil.
```

---

## 11. Points tranchés pendant la rédaction et écarts avec les maquettes

### 11.1 Points tranchés (ma proposition appliquée dans la spec ; à corriger si tu n'es pas d'accord)
1. **Montants multiples de 5.** L'agrégateur refuse un montant XOF qui n'est pas un multiple de 5. Proposition appliquée : montants saisis en multiples de 5, tranches et remises arrondies au multiple de 5 inférieur, la dernière tranche prend l'écart (100 000 F en 3 → 33 330, 33 330, 33 340). La règle 2 du PRD est complétée.
2. **Numéros complets.** REC-2026-0142, PAI-2026-0131, FAC-2026-0047 partout (les maquettes montrent parfois la forme courte REC-0142). La série repart chaque année scolaire : l'année dans le numéro évite toute confusion.
3. **Abonnement payé facture par facture.** Mensuel par défaut (comme les maquettes), trimestriel ou annuel possible (comme le PRD). Pas de prélèvement automatique (le mobile money ne le permet pas) : « Prochain prélèvement » devient « Prochaine facture ».
4. **Page du parent** : elle montre les échéances dues jusqu'à aujourd'hui + 30 jours (paiement à l'avance possible dans cette fenêtre). Au-delà : « Rien à payer pour l'instant » et la prochaine échéance.
5. **Paiement en attente** : revérifié toutes les heures ; « Échoué » après 48 h sans confirmation de l'opérateur ; pas de relance pendant 24 h sur ses échéances.
6. **Échéances déjà passées à la création d'un frais** (école qui arrive en cours d'année) : question « Déjà réglées avant Clovi | À encaisser ». « Déjà réglées » les marque payées sans reçu ni paiement (elles ne comptent pas dans l'encaissé de Clovi, mais dans le taux de recouvrement elles comptent comme payées).
7. **Paiement direct sur le numéro marchand** : saisi par l'école (Enregistrer un paiement, mobile money + référence), statut « À vérifier », confirmé à l'œil sur le compte marchand. La recherche automatique par référence de l'opérateur n'existe pas dans la documentation CinetPay : la ligne « Transaction trouvée sur le compte marchand » [6.2 bis] ne s'affiche que si l'agrégateur le permet. Plus tard : un lien « J'ai payé autrement » sur la page du parent.
8. **Balises `{frais}` et `{jours}`** (« la tranche 2 de scolarité », « 3 jours ») : utilisées par les textes Clovi.
9. **Ligne « Rapports » ajoutée** dans la fenêtre Inviter un membre [2.4] (le PRD la prévoit, la maquette l'avait oubliée). Paramètres reste réservé à l'administrateur.
10. **Approbation WhatsApp** : faite une fois par Clovi pour ses 12 textes (§8.6) ; les écoles ne voient aucun statut de modèle (16/12 : textes imposés).
11. **Réponses des parents au numéro de Clovi** (mode automatique) : réponse automatique avec le contact de l'école ; « STOP » arrête les relances de la famille.
12. **Consentement** : case à cocher par l'école avant de passer en mode automatique.
13. **Jour d'envoi non coché** : le rappel est reporté au prochain jour coché (sinon un rappel J0 tombant un dimanche décoché ne partirait jamais). Pendant les vacances : rien n'est préparé (PRD).
14. **Plusieurs frais le même jour** : un seul message avec le texte du rappel le plus avancé (après, puis jour même, puis avant).
15. **École suspendue** : lecture seule et aucune relance, mais la page de paiement des parents reste ouverte (l'argent va à l'école).
16. **Inscription en libre-service** depuis « Créer un compte école » (en essai), en plus de la création par l'équipe.
17. **Rapports calculés en direct** : la mention « Mis à jour aujourd'hui à 08:00 » [11.1] disparaît.
18. **Seuil « Bientôt Pro »** dans À surveiller : 80 % du plafond de la formule.
19. **Région** : base et fonctions à Paris (la plus proche proposée par Supabase et Vercel).
20. **Message d'annulation au parent** : texte fixe en première version (pas dans Modèles).
21. **Décision du 14/12 sur Rapports** (au lieu d'un module Trésorerie) : encaissements par jour et par mois, prévisions à 30, 60 et 90 jours, espèces encaissées à l'école par membre et par jour. Le prototype validé ne les montre pas : proposition appliquée, ajoutées dans le rapport Encaissements [11.2] comme deux blocs de plus (« À encaisser dans 30, 60, 90 jours » d'après les échéances, « Espèces encaissées par membre » d'après `paiements.saisi_par`).
22. **Rappels (16/12, validé par YAWO)** : 5 rappels fixes, réglés par moment + jours + heure ; le « dernier rappel de fin de mois » est remplacé par J+15 (le moment « fin de mois » disparaît). Libellés J-x calculés, jamais enregistrés.
23. **Textes imposés (16/12, validé par YAWO)** : écrits par Clovi, 3 versions par moment et 3 pour la confirmation ; plus d'éditeur, de balises à insérer, de limite de 500 caractères ni de « Texte d'origine ». Le message d'annulation reste un texte fixe (point 20).
24. **Interface (16/12, validé par YAWO)** : style Rhea avec champs blancs, défilement façon Shopify, indigo seulement pour la sélection et les actions.
25. **Statut d'un élève (18/12)** : paiement seulement ; sans contact et en pause deviennent des marqueurs (§3.9).
26. **Dû à ce jour (18/12)** dans les listes, Reste dû de l'année sur les fiches (§3.7).
27. **Écran Vérifier [6.4] fusionné dans [6.2 bis] (18/12)** ; page d'échec [9.4] avec « Réessayer » seulement.
28. **Jeu de démo unique (18/12)** : l'étape 2 crée une seule école de démonstration (Les Étoiles, 412 élèves) dont tous les chiffres se recoupent d'un écran à l'autre (liste, accueil, rapports, relances). Les chiffres des maquettes sont des exemples et peuvent différer entre écrans.

29. **Jeu de démo, règles fixées (18/12)** : famille Mensah = M. Kodjovi Mensah, 3 enfants : Kossi (CM2 A, aucune remise, année 530 000 = inscription 50 000 + scolarité 3 × 150 000 + cantine décembre et janvier 15 000 chacune ; payé 215 000), Ama (CE2, remise fratrie 5 % sur la scolarité, soit -7 500 par tranche), Efua (CP2, cantine). Tranche 2 de Kossi et Ama = 300 000 - 7 500 = **292 500 FCFA** : c'est le montant des relances, du paiement PAI-2026-0131 et du reçu REC-2026-0142. Sur la page parent, Efua (cantine de janvier) est décochée dans l'exemple, d'où « Payer 292 500 FCFA ».
30. **Accès à vie (18/12, validé par YAWO)** : une seule option, montant payé ou 0 si offert (§8.12).
31. **Identifiants légaux (18/12, validé par YAWO)** : liste libre nom + numéro, école et Clovi (§2.2, §2.3).
32. **Membres de l'équipe Clovi** : accès par menu (Aucun, Voir, Voir et modifier) comme les membres d'une école, plus un droit à part pour ouvrir le compte d'une école (§5.4). Ma proposition appliquée.
33. **Notifications de l'équipe** : 8 événements, e-mail et Telegram au choix pour chacun ; résumé de la semaine par e-mail le lundi à 8 h. Ma proposition appliquée.

### 11.2 Écrans à dessiner pendant le développement (sur les modèles existants)
Ils n'ont pas de maquette ; la spec dit leur contenu et le modèle à suivre :
- Créer un compte école (modèle [1.2]) ; nouveau mot de passe (modèle [1.2]).
- Nouvelle année scolaire en 4 étapes (modèle [5.2]).
- Paiement en double (modèle des fenêtres de [6.2 bis]).
- Page parent « Paiement en cours de confirmation » et page « Ce lien n'est plus valable » (modèle [9.3]).
- Modifier un élève, Changer de classe, Archiver, Supprimer (modèles [4.4] et [6.5]).
- Ajouter des élèves à un frais « élèves inscrits » (modèle [4.2]).
- Créer une école, Changer de formule, Prolonger l'essai, Remise, Suspendre (admin, modèle des fenêtres).
- Fermer le compte (confirmation en tapant le nom).
- Bandeaux lecture seule et suspendue (modèle du bandeau d'assistance).

### 11.3 Toujours ouverts dans le PRD (§10)
Montants des formules et durée de l'essai (valeurs du prototype en attendant : 15 000, 30 000, 50 000 FCFA, essai 30 jours) ; pays de l'école pilote ; pays du numéro WhatsApp de Clovi. La question « garder ou retirer le mode manuel » n'est pas tranchée : la spec garde les deux modes, comme le PRD.

---

## 12. Vérification : chaque écran et chaque règle ont leur place

### 12.1 Écrans du prototype → étape de construction
| Écran | Étape | Écran | Étape |
|---|---|---|---|
| 1.1 Coquille, première utilisation | 1, 11 | 6.1 Liste des paiements | 7 |
| 1.2 Connexion | 1 | 6.2 / 6.2 bis Détail d'un paiement | 7 |
| 1.3 Accepter une invitation | 1, 3 | 6.3 Enregistrer un paiement | 7 |
| 1.4 Notifications | 11 | 6.3 auto Enregistrer, envoi automatique | 7, 10 |
| 1.5 Menu du profil | 1 | 6.5 Annuler un paiement | 7 |
| 1.6 Composants communs | 1 | 7.1 / 7.1 bis Relances par frais, ajouter | 9 |
| 1.7 / bis / ter Aide | 14 | 7.2 Relances d'un frais | 9 |
| 2.1 Mon profil | 3 | 7.3 / 7.3 auto Résultats d'un envoi | 9, 10 |
| 2.2 École | 3 | 7.4 / 7.4 bis À envoyer aujourd'hui, sélection | 9 |
| 2.3 / 2.4 Membres, inviter | 3 | 7.4 auto / auto bis Envois du jour, corriger | 10 |
| 2.5 / 2.5 auto Relances (5 rappels) | 3, 10 | 7.5 Envoyer puis suivante | 9 |
| 2.6 Modèles de messages | 3, 10 | 7.6 Pause d'un parent | 9 |
| 2.7 Paiement | 3, 8 | 7.7 Rien à envoyer | 9 |
| 2.8 Année scolaire | 3, 12 | 8.1 / 8.1 bis Reçus, sélection | 7 |
| 2.9 Abonnement | 3, 13 | 8.2 Aperçu d'un reçu | 7 |
| 3.1 / 3.1 auto / 3.1 bis / 3.1 ter / 3.2 chargement Accueil | 11 | 8.3 / 8.4 Reçu annulé, aucun reçu | 7 |
| 4.1 / 4.2 Liste des élèves, sélection | 4 | 9.1 / bis / ter Page parent | 8 |
| 4.3 Fiche élève | 4 | 9.2 / 9.3 / 9.4 Reçu, rien à payer, échec | 8 |
| 4.4 Ajouter un élève | 4 | 10.0 Accueil admin | 13 |
| 4.5 / 4.6 / 4.6 bis Import | 6 | 10.1 / 10.2 Écoles, fiche école | 13 |
| 4.7 Fiche parent | 4 | 10.3 / 10.4 / 10.5 Formules, factures, paramètres (Entreprise, Facturation, Équipes, Inviter, Notifications, Mon profil) | 13 |
| 5.1 Liste des frais | 5 | 10.6 Mode assistance | 13 |
| 8.2 PDF Reçu du parent | 7 | 10.2 accès à vie, école à vie, facture PDF | 13 |
| 5.2 (1/3, 2/3, 3/3) Créer un frais | 5 | 10.7 / bis / 10.8 Support, ticket | 14 |
| 5.3 Détail d'un frais | 5 | 11.1 à 11.5 Rapports | 12 |
| 5.4 Ajouter une remise | 5 | | |

### 12.2 Règles et critères du PRD → spec
| PRD | Où dans la spec |
|---|---|
| §2 Rôles (2 administrateurs, permissions par module, équipe, parent sans compte) | 2.3 membres, 5.1, 5.2, 5.3 |
| §3 Glossaire | 2 (une table par notion) |
| §4 règle 1 Montant d'une échéance | 3.4, 3.5 |
| §4 règle 2 Arrondi, dernière tranche | 3.1, 3.3, 11.1 point 1 |
| §4 règle 3 Reste dû | 3.7 |
| §4 règle 4 Affectation | 2.6 affectations, 8.4 |
| §4 règle 5 Lien = échéances entières | 8.4 |
| §4 règle 6 Partiel en manuel seulement | 8.4, 4 |
| §4 règle 7 Taux de recouvrement | 3.10 |
| §4 règle 8 Payé après relance | 3.12 |
| §4 règle 9 Ventilation | 3.11 |
| §4 règle 10 Comparaisons, couleurs | 3.13 |
| §4 règle 11 Remise par frais, plafond | 3.4, 4 |
| §4 règle 12 Mensuel, jour 31 | 3.6 |
| §4 règle 13 Saisi / calculé | 0 (principe 3), 3 |
| §5 Statuts (échéance, élève, paiement, relance, reçu, contact, école) et couleurs | 3.8, 3.9, 2.6, 2.7, 2.3, 7.4 |
| §6.1 Connexion, mot de passe 1 h, invitations, 2 admins, menu masqué, dernier admin | 1, 4, 5, étapes 1 et 3 |
| §6.1 Recherche globale Ctrl K | 8.14, étape 11 |
| §6.1 Menu du profil, Changer d'école si plusieurs | 1 (adresses), étape 1 |
| §6.1 Photo et logo, sécurité des images | 9.2, étape 3 |
| §6.2 Import 3 étapes, sans contact, impayés cochés, indicatif, familles, 5 000 lignes | 8.11, 4, étape 6 |
| §6.3 Élèves (liste, sélection, ajout, en cours d'année, fiches, départ, changement de classe, civilité, suppression) | 3.5, 3.9, 4, étape 4 |
| §6.4 Frais (3 étapes, qui paie, comment, tarif, blocages, tranches 100 %, mensuel, modification, remise) | 2.5, 3.2 à 3.6, 4, étape 5 |
| §6.5 Page parent (téléphone, calcul à l'instant, en retard d'abord, enfant par enfant, page hébergée, reçu, rien à payer, échec, sans compte marchand, lien annuel non devinable) | 8.4, 9.4, étape 8 |
| §6.6 Paiements (liste, détail, confirmation automatique, revérification horaire et 24 h, manuel, référence vérifiée et unique, doublon, annulation avec motif, boutons, reçu sans trou) | 8.4, 6.1, 4, étapes 7 et 8 |
| §6.7 Rappels (5 fixes, J-x calculés), textes Clovi au choix, gras du montant et de la date, lien non gras | 2.3, 8.5, 8.6, étape 3 |
| §6.7 Un frais = ses relances ; mode manuel ; mode automatique ; réglages d'échec | 2.7, 8.2, 8.3, étapes 9 et 10 |
| §6.7 Un message par famille, plusieurs frais, notification manuel, wa.me, statuts automatiques, échec et correction, suspension, Inutile, Remplacée, pauses, modifications appliquées aux suivantes, lien ouvert, résultats, fuseau | 8.2, 8.3, 8.9, 3.12 |
| §6.8 Reçus (contenu, liste, bannière, envoi, annulé) | 2.6, 8.3, 8.4, étape 7 |
| §6.9 Accueil (dynamique, tout est fait, ligne automatique, prochaines échéances) | 3.14, 8.8, étape 11 |
| §6.10 Année scolaire (copie, passage, reliquats, lecture seule) | 8.10, étape 12 |
| §6.11 Abonnement (lecture seule, 12 mois), admin, assistance, libellés sans le nom | 8.12, 5.3, 3.15, étape 13 |
| §6.11 Accueil admin (filtre, 4 cartes légères, bâtons par semaine ou mois, survol d'un bâton, À surveiller, Top 5, Écoles par formule, Paiements récents) | 3.15, 7.1, 7.3, étape 13 |
| §6.12 Rapports (vue d'ensemble, 4 rapports, automatique, filtres, clic vers la liste, exports) | 3.10 à 3.13, étape 12 |
| §6.13 Règles d'interface (listes, fiches, boutons, écran figé et barre compacte, couleurs, formulaires, Paramètres, icônes) | 7, étape 1 |
| §6.14 Aide et support (formulaire, contexte, Mes demandes, Support, statuts, Telegram, e-mail, même file d'envoi) | 2.2, 8.7, 8.13, 9.1, étape 14 |
| §7 Première version : deux modes d'envoi, responsive | 8.3, étapes 9, 10, 15 |
| §8 Formules modifiables dans l'admin | 2.2, 3.15, étape 13 |
| §9 Contraintes (web installable, français, XOF, fuseau, pas de fonds, isolation, sauvegarde quotidienne, journal, moteur séparé, Supabase et Vercel, reçu de l'école fait foi, shadcn) | 0, 1, 6.2, 9, étape 1 |
| Règles de sécurité de YAWO : jeton du bot côté serveur ; images (type par le contenu, ré-encodage, SVG refusé, stockage séparé en lecture seule) | 9.1, 9.2, CLAUDE.md |

Rien du PRD ni du prototype n'est resté sans place dans la spec. Les ajouts nécessaires repérés pendant la vérification sont listés en 11.1 et 11.2.
