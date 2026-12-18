---
name: Clovi
description: Charte de Clovi appliquée à shadcn/ui (Base UI, style rhea, champs blancs)
---

# Clovi : DESIGN.md

## Base
- shadcn/ui sur **Base UI**, style **rhea** (validé le 16/12 : plus compact et plus arrondi que vega), gabarit vite ou next.
- Initialisation : `pnpm dlx shadcn@latest init --base base --preset rhea --template <next|vite>`
- **Seule retouche de Rhea : les champs.** Rhea leur donne un fond gris plein ; Clovi les veut en **fond blanc avec contour fin**. Dans `input`, `input-group`, `select`, `native-select`, `textarea`, `combobox`, `checkbox`, `radio-group` : remplacer `border-transparent bg-input/50` (ou `bg-input/90`) par `border-input bg-background shadow-xs`.
- Skills : `pnpm dlx skills add shadcn/ui`
- Icônes : lucide-react (contour), jamais d'emoji.
- Police : **Geist** (texte), **Geist Mono** (références, n° de reçu, balises).
- Arrondi : `--radius: 0.625rem` (10 px). Badges arrondis (style rhea).
- Cartes : arrondi **16 px** (18/12, YAWO ; Rhea met 24 px, jugé trop rond, 12 px jugé trop carré). Une seule règle : `[data-slot="card"] { border-radius: 16px; }`. Boutons et champs inchangés.
- En-tête de page : à côté du bouton principal, bouton contour **« Autres actions ▾ »** (texte + chevron), jamais un bouton icône « ⋯ » (18/12). Le « ⋯ » reste pour le menu d'une ligne de tableau.
- Historique de la fiche école admin : façon Shopify, champ « Laisser un commentaire… » en haut (équipe Clovi seulement), fil vertical à points carrés, regroupé par jour, heure à droite.
- Documents PDF (reçu du parent, facture d'abonnement) : A4, gris et noir, tampon PAYÉ/ANNULÉ à gauche des totaux, montant en lettres, identifiants légaux en liste libre (spec §8.15).

## Logo
Monogramme « C » blanc avec un point (pièce) sur carré indigo arrondi. Nom « Clovi » en Geist semi-gras à côté.
Variantes : fond clair, fond sombre, icône d'appli.

## Couleurs (variables shadcn)

| Variable | Clair | Sombre |
|---|---|---|
| --background | #F8FAFC | #020617 |
| --foreground | #0F172A | #F8FAFC |
| --card / --popover | #FFFFFF | #0F172A |
| --card-foreground / --popover-foreground | #0F172A | #F8FAFC |
| --primary | #4F46E5 | #6366F1 |
| --primary-foreground | #FFFFFF | #FFFFFF |
| --secondary / --muted / --accent | #F1F5F9 | #1E293B |
| --secondary-foreground / --accent-foreground | #0F172A | #F8FAFC |
| --muted-foreground | #64748B | #94A3B8 |
| --destructive | #DC2626 | #EF4444 |
| --success | #16A34A | #22C55E |
| --warning | #D97706 | #F59E0B |
| --info | #2563EB | #3B82F6 |
| --success/warning/info/destructive-foreground | #FFFFFF | #FFFFFF |
| --border | #E2E8F0 | #1E293B |
| --input | #E2E8F0 | #334155 |
| --ring | #818CF8 | #818CF8 |
| --chart-1 à 5 | #4F46E5, #A5B4FC, #16A34A, #D97706, #DC2626 | mêmes |
| --sidebar | #F1F2F6 (scope .shop) | #0F172A |
| --sidebar-foreground | #334155 | #CBD5E1 |
| --sidebar-accent | #E4E5EE (scope .shop) | #1E293B |
| --sidebar-border | #E2E8F0 | #1E293B |

`--success`, `--warning`, `--info` sont ajoutées dans `@theme inline` (`--color-success: var(--success)` etc.), et le composant `Badge` reçoit les variantes `success`, `warning`, `info` (fond à 10 %, texte plein).

## Libellés
- Le premier écran s'appelle « Accueil » (et non « Tableau de bord »).
- Accueil de l'école façon Shopify (16/12) : bandeau du haut sans cartes (période, 4 chiffres libellé à gauche au-dessus de la valeur avec petite courbe + %, « Compte actif » à droite), « Bonjour {prénom} ! » centré, actions du jour en pastilles contour avec compteur (3 au plus + « +N »), un grand graphique centré, 3 cartes à trait fin sans ombre avec bouton pilule.
- Vocabulaire : on dit « parent », jamais « famille » (« Parents en retard », « Fiche parent », « 64 parents »).
- Formules d'abonnement : Essentiel (jusqu'à 200 élèves), Croissance (201 à 500), Pro (501 à 1 000), Sur mesure (plus de 1 000).

- Texte des boutons de fenêtre : verbe seul quand le titre donne le contexte (« Vérifier un paiement direct » → Confirmer ; « Ajouter une remise » → Ajouter ; « Créer un frais » → Créer). Verbe + objet pour une action dangereuse ou ambiguë et pour les paiements (Annuler le paiement, Supprimer l'élève, Confirmer le paiement, Enregistrer le paiement) et hors fenêtre (Confirmer le paiement dans un bloc de page). Bouton principal de liste court : « + Paiement », « + Frais ».
- Ligne annulée dans un tableau : fond de ligne normal, seul le texte est gris, montant barré, statut inchangé.
- Choix sélectionné (cartes de choix, version de texte choisie) : contour indigo (bord primary + ring-1 ring-primary) sur fond indigo très léger (bg-primary/5), badge « Choisie » indigo. Élément sélectionné d'une liste (ex. rappel dans Modèles de messages) : fond gris (bg-muted).
- Champs : exemple en gris dans le champ (« ex. Tranche 1 ») ; dates = saisie JJ/MM/AAAA + icône calendrier.

## Sens des couleurs
- Indigo (`primary`) : sélection et actions seulement (bouton principal, bouton radio et contour de ce qui est choisi, badge « Choisie », pastilles de rappel J-7 / J0 / J+7, liens). Tout ce qui est passif est en **gris neutre** : balises des textes (Parent, Montant…) sur fond gris en texte normal (pas de gras), fond de l'aperçu WhatsApp. Ne pas mettre d'indigo partout (16/12).
- Vert (`success`) : payé, envoyé, réussi.
- Orange (`warning`) : à surveiller, partiel, en pause.
- Rouge (`destructive`) : en retard, erreur, annulation.
- Bleu (`info`) : dû, information.

## Composants
- Mise en page (style Shopify, validé le 14/12) : `Sidebar` gris clair #F1F2F6, pas de barre du haut ; logo, puis recherche (`InputGroup` + `Kbd` Ctrl K) sous le logo, modules, puis en bas Paramètres et le profil (`Avatar`, nom, école, cloche). Contenu dans un panneau blanc arrondi (`rounded-xl`, bordure, marge de 8 px), cartes blanches avec ombre légère. Paramètres : le menu principal se réduit en icônes seules et le menu des sections s'affiche à côté ; « Mon profil » est la première section. Espace d'administration au même style.
- Boutons : `Button` default (principal), outline (secondaire), destructive, ghost ; `size="sm"` dans les lignes. Forme du style Rhea (aucune retouche dans le composant) ; champs blancs à contour fin (voir Base). Actions groupées (sélection) : boutons gris, texte noir, avec icône. Menu des sections de Paramètres : arrondi léger.
- Texte d'aide sous un champ : une seule ligne, 11 px, icône info + phrase courte.
- Pas de cartes de chiffres en haut des pages : chiffres posés sur la page (libellé gris, valeur, courbe verte si bon, rouge si mauvais). Résumés discrets, jamais imposants. Statuts alignés à gauche. Colonnes figées. Module Rapports pour les statistiques.
- Écran figé : le menu à gauche et la page ne défilent jamais. Seul le contenu du panneau principal blanc arrondi défile, à l'intérieur ; le haut et le bas du panneau restent toujours visibles. Sur les fiches, la barre du haut (retour, nom, actions) reste collée en haut du panneau.
- Pagination : petite pastille flottante « ‹ 1-50 sur 412 › » (texte 13 px, boutons 28 px), posée en bas à gauche du panneau, affichée dès que le contenu dépasse le panneau (dès qu'il faut défiler), quel que soit le nombre de lignes ; 50 lignes par page.
- Fenêtres : quand le contenu d'une fenêtre change (choix, étape, option qui ajoute des champs), la même fenêtre reste ouverte et s'allonge ou se raccourcit en douceur (hauteur animée, environ 0,2 s). Jamais de disparition puis réapparition. L'animation d'ouverture ne joue qu'à la première ouverture.
- Menu latéral compact, à l'échelle de Shopify (école et admin) : largeur 216 px, éléments de 28 px, texte 14 px avec hauteur de ligne 20 px (comme le texte du contenu, demandé par YAWO le 15/12), logo 24 px, recherche 32 px. En bas : avatar 24 px + le nom de la personne seul (pas le nom de l'école ni le rôle).
- Menu latéral, survol et actif bien distincts : survol = voile gris très léger (3,5 % de noir ; admin : 5 % de blanc) ; actif = fond plus marqué (#DCDDE8 ; admin : 16 % de blanc) + texte en gras (600).
- Défilement FAÇON SHOPIFY sur toutes les pages (16/12, remplace l'en-tête figé) : en haut de page, le grand titre et sa phrase normalement ; ils défilent avec le contenu. Dès que le titre est passé, une **barre compacte** de 52 px apparaît collée en haut du panneau, sur toute sa largeur : icône de la page + titre en petit (14 px, demi-gras), fond du panneau, trait fin dessous ; le contenu passe dessous. Rien n'apparaît sur une page qui ne défile pas. Les fiches gardent leur barre du haut collée qui reprend le nom.
- Recherche du menu (école et admin) : champ blanc avec trait et ombre légère (admin : voile blanc 10 %), plus visible que le menu. Un clic ou Ctrl K (⌘K sur Mac) ouvre une fenêtre de recherche centrée sur fond assombri, comme Shopify : champ en haut + filtre, pastilles de catégories (école : Élèves, Parents, Paiements, Reçus, Relances, Pages ; admin : Écoles, Factures, Pages), état vide « Rechercher dans <école> », résultats groupés par catégorie avec icône, flèches haut/bas + Entrée, pied « Ouvrir ↵ », Échap ou clic dehors pour fermer.
- Paramètres : les sections avec un tableau (Membres et accès, Abonnement) ou plusieurs colonnes (Modèles de messages) prennent la largeur large (1120 px max) pour que rien ne soit coupé ; les formulaires gardent 760 px. Modèles de messages en 3 colonnes : liste des 5 rappels (pastille J-x) + Confirmation | versions écrites par Clovi en cartes radio (texte non modifiable, balises en pastilles grises) | aperçu chez le parent ; libellés courts (« Confirmation »). Relances : 5 rappels fixes en tableau (pastille J-x, moment, jours, heure 24 h, interrupteur).
- Menu réduit : bouton Réduire à droite du logo ; en mode réduit, icônes seules et le nom du module en infobulle au survol ; bouton Agrandir sous le logo.
- Photo et logo : on clique sur le rond (photo) ou le carré (logo), une icône appareil photo l'indique (pastille en bas à droite, voile au survol) ; aide sur une ligne « PNG, JPG ou WEBP, 2 Mo maximum. Image carrée conseillée. » ; message rouge si le format ou la taille ne va pas.
- Barre de recherche des listes (vue + recherche + Filtres) : hauteur 36 px, arrondi 12 px, comme Shopify.
- Cartes de l'accueil admin (les 4 chiffres ET toutes les autres cartes) : très légères, trait très fin (8 % de noir) et AUCUNE ombre (classe card-flat), jamais de grosses ombres façon tableau de bord.
- Graphiques : un montant ne s'affiche qu'au survol (pas d'étiquette sur chaque bâton) ; un nombre et son % ne sont jamais séparés par une virgule (% dans une pastille grise à part).
- Statuts : `Badge` (Payée success, Due info, En retard destructive, Partielle warning, Annulée outline barrée).
- Listes : titre compact avec icône, boutons à droite ; vues cliquables avec chiffres (remplacent cartes + onglets, vue active encadrée indigo) ; recherche pleine largeur + filtres ; `Table` sans carte, en-tête gris arrondi, cases à cocher (sélection = barre d'actions groupées dans l'en-tête : Envoyer une relance, Mettre en pause, Exporter, ⋯) ; info secondaire en petit gris sous la principale (matricule, téléphone, élèves, heure) ; classe et type en texte simple (pastilles = statuts seulement) ; ligne Total toujours ; menu ⋯ = Modifier, Archiver, Supprimer ; clic sur la ligne = fiche ; pagination en pilule.
- Formulaires : `FieldGroup`, `Field`, `FieldLabel`, `FieldDescription`, `FieldError` ; montants en `InputGroup` avec « FCFA » ; choix courts en `ToggleGroup` ; listes en `Select` / `Combobox`.
- Fenêtres : `Dialog`, `AlertDialog` (confirmation argent ou irréversible).
- États : `Empty` (3 cas), `Skeleton`, `Spinner`, `Progress`, `Alert`, toast.
- Revue du 18/12 :
  - Statut d'un élève = paiement seulement (À jour, Due, Partiellement payée, En retard ; Archivé). Sans contact = « - » + mention « Aucun numéro » orange (text-xs, warning) dans la colonne Contact, et une vue « Sans contact ». En pause = petite icône grise à côté du nom.
  - Listes : colonne et chiffre « Dû à ce jour (FCFA) » ; fiches : « Reste dû » de l'année.
  - Tableaux de résultats : le nombre puis le % dans une pastille grise (« 72 » + « 41 % »), aussi dans les cellules.
  - Statut « Active » des relances d'un frais en vert (success).
  - Chargement d'une page : même mise en page que la page chargée, titres affichés tout de suite, valeurs en `Skeleton` (voile gris 7 %, animate-pulse). Modèle : 3.2 Accueil.
  - Première utilisation (1.1) au modèle du nouvel accueil : « Bonjour {prénom} ! », phrase d'accueil, une carte Mise en route centrée (barre de progression, 4 étapes en lignes, bouton de l'étape suivante) ; pas de compteur dans le menu.
  - Libellés : « Ce mois-ci », « Espèces », « Payé après relance », « fiche du parent ».

## À faire / à ne pas faire
- Toujours un composant shadcn avant du balisage maison ; espacements `gap-*`, tailles `size-*`.
- Aucune couleur brute (`bg-blue-500`), aucune surcharge `dark:` de couleur dans les écrans.
- Pas de point médian ni de tiret long dans les textes visibles.
- Montants : `1 250 000 FCFA` ; dates `JJ/MM/AAAA` ; valeur vide « - ».

## Écarts connus
- Graphiques : dessinés en barres simples dans les maquettes ; dans l'appli, utiliser `Chart`.
- Aperçu WhatsApp et reçu PDF : composants produit, construits à partir de `Card`. Bulle WhatsApp arrondie aux 4 coins, sur le fond gris du panneau d'aperçu.
- Logos des agrégateurs (CinetPay, etc.) non inclus dans les maquettes.
