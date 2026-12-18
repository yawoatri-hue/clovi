# Règles de design de Clovi

Ce fichier reprend l'annexe « Design rules » de la procédure SaaS (en anglais, telle qu'écrite), précédée de ce qui est propre à Clovi. En cas de différence, la partie « Propre à Clovi » et DESIGN.md gagnent.

## Propre à Clovi
- Base : shadcn/ui sur Base UI, style rhea (champs remis en fond blanc à contour fin), lucide-react, Geist et Geist Mono. Valeurs de la charte : DESIGN.md (racine du projet).
- Monnaie : FCFA (XOF) sans décimales, montants multiples de 5 ; « 1 250 000 FCFA » ; colonne « Montant (FCFA) » avec le nombre seul.
- Dates JJ/MM/AAAA, heures HH:MM, fuseau du pays de l'école.
- Listes : pas de cartes de chiffres en haut ; chiffres posés sur la page (libellé gris, valeur, évolution colorée) ; en-tête = titre + période (pilule grise sans bordure) + « Autres actions ▾ » (Exporter, Importer ; bouton contour avec texte et chevron, jamais un bouton icône ⋯) + bouton principal court ; barre d'outils vue + recherche + Filtres ; filtres actifs en pilules ; colonnes figées ; statuts et textes à gauche, montants à droite ; ligne Total toujours ; 50 lignes ; pagination flottante en bas à gauche du panneau ; ⋯ d'une ligne = Modifier, Archiver, Supprimer ; ligne annulée = texte gris et montant barré.
- Fiches : modèle de la fiche élève (960 px, retour + Autres actions, nom collé en haut au défilement, Prochaine action, historique, colonne droite avec notes) ; pas de flèches précédent/suivant.
- Boutons au style Rhea ; actions groupées grises avec icône ; bouton qui ouvre un menu sans icône devant.
- Écran figé : seul le contenu du panneau principal défile. Défilement façon Shopify : le grand titre défile avec la page, puis une barre compacte (icône + titre en petit, trait dessous) reste collée en haut du panneau.
- Couleurs : indigo seulement pour la sélection et les actions (bouton principal, radio et contour de ce qui est choisi, pastilles de rappel J-x) ; tout ce qui est passif en gris neutre (balises des textes en texte normal, sélection de liste, fond de l'aperçu).
- Relances : 5 rappels fixes, libellés J-x calculés partout ; textes des messages imposés (écrits par Clovi, 3 versions au choix), jamais d'éditeur libre.
- Fenêtres plutôt que pages ; la fenêtre s'allonge en douceur sans réapparaître ; choix sélectionné avec contour indigo ; aide sous un champ sur une seule ligne (11 px, icône info) ; exemples dans les champs (« ex. Tranche 1 ») ; dates saisissables + calendrier.
- Menu latéral 216 px, texte 14 px / 20 px ; survol léger, actif marqué et gras ; menu réductible avec infobulles ; en bas avatar + nom seul.
- Accueil admin : cartes card-flat (trait 8 % de noir, aucune ombre).
- Accueil école : bandeau du haut sans cartes, pastilles d'actions (3 au plus + « +N »), un grand graphique, 3 cartes card-flat. Voir SPEC §3.14 et §8.8.
- Vocabulaire : « parent », jamais « famille » dans l'interface.
- Statut d'un élève = paiement seulement ; sans contact = mention orange « Aucun numéro » dans la colonne Contact (+ vue Sans contact) ; en pause = icône à côté du nom. Voir SPEC §3.9.
- Listes : « Dû à ce jour (FCFA) » ; fiches : « Reste dû ». Voir SPEC §3.7.
- Chargement : même mise en page que la page, titres tout de suite, valeurs en Skeleton (modèle 3.2). Première utilisation : modèle 1.1 (carte Mise en route centrée).
- Libellés fixes : « Ce mois-ci », « Espèces », « Payé après relance », « fiche du parent ».
- Graphiques : montant seulement au survol ; un nombre et son % jamais séparés par une virgule (% dans une pastille à part) ; courbes vertes si bon, rouges si mauvais, jamais violettes.
- Le nom de l'appli n'apparaît pas dans les libellés (« Équipes »).
- Noms des composants produit : voir docs/SPEC.md §7.3 ; statuts : §7.4.

## Appendix: Design rules (every SaaS)

These rules apply to every product. Copy them into each project as `docs/REGLES-DESIGN.md` and complete them with the product's specifics. Brand values (logo, colors, fonts) change per product; these rules do not.

### Correspondence with shadcn/ui

Every rule below is applied with shadcn/ui components. Use their normal variants; change the look only through the theme or the components' variants.

| Need | shadcn/ui |
|---|---|
| Layout: sidebar, top bar | `Sidebar`, `Breadcrumb`, `DropdownMenu` (profile menu), `Avatar` with `AvatarFallback` |
| Primary, secondary, danger, ghost button | `Button` variants `default`, `outline`, `destructive`, `ghost`; `size="sm"` in table rows |
| Button while saving | `Button` with `Spinner` and `disabled` |
| Icon in a button | lucide icon with `data-icon="inline-start"` |
| Summary card | `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`) |
| Table, sorting, pagination | `Table` (data table pattern), `Pagination` |
| "⋯" row menu | `DropdownMenu` |
| Status pill | `Badge` |
| Tabs | `Tabs` with `TabsList` (default style: grey track, white active tab) |
| Form, labels, help text, errors | `FieldGroup`, `Field`, `FieldLabel`, `FieldDescription`, `FieldError`; `FieldSet` for groups |
| Amount field with unit | `InputGroup` with `InputGroupInput` and `InputGroupAddon` |
| Dropdown with search and "+ Ajouter" | `Combobox` |
| Choice between 2 to 7 options | `ToggleGroup` |
| Date | `Calendar` in a `Popover` |
| Dialog, confirmation | `Dialog`, `AlertDialog` |
| Phone bottom sheet, side panel | `Drawer`, `Sheet` |
| Toast | `toast` (Base UI projects), `sonner` (Radix projects) |
| Banner, warning | `Alert` |
| Tooltip | `Tooltip` |
| Empty states | `Empty` |
| Loading | `Skeleton`, `Spinner`, `Progress` |
| Chart | `Chart` |
| Separator | `Separator` |

Colors: red = `destructive`, green = `success`, orange = `warning`, blue = `info` (variables added to the theme), brand color = `primary`. Spacing with `gap-*` (not `space-y-*`), equal sizes with `size-*`, conditional classes with `cn()`.

### General

- Theme values only (Step 6, point 7). Spacing on a 4 px scale; few text sizes.
- One meaning per color, everywhere: red = problem or error, orange = to watch or half done, green = done or success, blue = information. The brand color is kept for the main action.
- One primary button per area.
- Formats through a single formatting file: `1 250 000 FCFA`, dates `JJ/MM/AAAA`.
- **Punctuation in user-facing text** (screens, PDFs, e-mails, exports, in any language): no middle dot "·" between two items, no long dashes "–" or "—" inside text. Use the sign the sentence needs: a comma, a colon, a semicolon, a plain hyphen "-", "au" or "à" between two dates or numbers, or a new line. Never just remove the sign and glue the words.
- **Empty cell or empty value**: a short grey hyphen "-", coming from one shared constant.
- No explanatory text on screens; short labels; the same word for the same thing everywhere.

### Layout

- Sidebar on the left (one icon per module, "Paramètres" at the bottom). Top bar with search, notifications and the profile menu (profile, sign out).
- On very large screens the content stops at a maximum width (about 1 400 to 1 600 px). All list pages have the same width.

### Tables

- 3 to 7 columns on desktop (the Action and checkbox columns are not counted). With 1 or 2 pieces of information, use a simple label/value list instead. More than 7: keep the 7 most useful, the rest goes to the detail page.
- Same column order everywhere: date or number, who (client, supplier), what, amounts, status, Action.
- Alignment: text and dates left, amounts and quantities right, short counts and status pills centred. The header follows its column.
- Three widths: narrow (date, status, short quantity), normal (amounts), wide (name, description). The wide column absorbs the extra space; a table is never narrowed and centred.
- Unit in the header when the whole column has the same unit: "Montant HT (FCFA)", "Quantité (t)"; the cells show the number only. Unit in each cell when it changes from row to row ("40 t", "250 kg"); the header is then "Quantité" alone.
- Amounts always say which one: "Montant TTC (FCFA)", never "Montant" alone. Order HT, TVA, TTC from left to right. Short form when the column is narrow: "HT (FCFA)".
- Total row at the bottom, computed on all filtered rows. Different units are never added: that cell shows the grey hyphen.
- No empty header (the menu column is titled "Action").
- One row height, no line wrap; long text is cut with "…" and shown in full on hover.
- A click on a row opens its detail. Row actions are in a "⋯" menu at the right end; "Supprimer" is in that menu, never a bin icon on every row.
- Above the table: tabs and filters on the left, search on the right. The page's main button is at the top right of the page.
- Sorting and pagination.
- Phone: cards with 3 or 4 pieces of information.

### Summary cards

- At most 4 per row.
- Label, value with its unit, then the change against the previous period: "↑ 12 % (+450 000) vs mois dernier".
- The color follows the meaning, not the sign: sales up = green, expenses up = red.
- Compare like for like: on the 24th, the 1st to the 24th of this month against the 1st to the 24th of last month.
- Previous period at 0: no percentage ("Nouveau" or nothing).
- A click on a card opens the matching list.
- A mini chart inside a card: dashboard only.

### Buttons

- 4 types: primary (filled, brand color), secondary (border), danger (red), ghost (text only).
- One normal size; a smaller one only inside table rows. A button is as wide as its text; full width only at the bottom of phone forms.
- Text = verb + object, 3 words max ("Ajouter un bon", "Encaisser"). Never "OK" or "Valider" alone.
- The page's main action is at the top right; in a dialog, at the bottom right, with "Annuler" on its left.
- At most 3 buttons at the top of a page; more go in an "Autres actions ▾" menu (outline button with text and chevron, never an icon-only "⋯" in a page header). Cards are rounded 16 px.
- While saving: a spinner in the button, and it cannot be clicked again (prevents double payments).
- A disabled button says why on hover ("Choisissez d'abord un client").

### Tabs

- Tabs show views of the same thing (Factures: Toutes, Ouvertes, Payées, Annulées). Never used to move between modules: that is the sidebar.
- 2 to 6 tabs; more becomes a dropdown.
- Order: "Toutes" or the most used first, "Annulées" or "Archivées" last. Optional counter ("En retard 4").
- No tabs inside tabs.
- One style everywhere: a grey track; the active tab is white with a light shadow and dark bold text; the others have grey text and get slightly darker on hover. Never the brand color on the active tab.

### Icons

- One family (lucide-react, outline), chosen as the icon library at `shadcn init`. No emojis. No size classes on icons inside shadcn components.
- One icon = one meaning: + add, pencil edit, bin delete, down arrow export, magnifier search, funnel filter, calendar period, ⋯ more actions, bell notifications.
- An icon alone only if everyone knows it (magnifier, bell, ⋯), with a tooltip; otherwise icon + text. No decorative icons.

### Dialogs and messages

| Type | When |
|---|---|
| Dialog (centre) | a short action, up to about 8 fields; more becomes a full page |
| Confirmation | only for what cannot be undone or touches money |
| Warning | an impossible action: why, what to do, and a button leading there |
| Toast (bottom, disappears) | a confirmation ("Enregistré"), or a technical error (no connection) with "Réessayer"; never a form error |
| Banner (top of the page) | lasting information (trial ending, new version) |
| Tooltip | a very short explanation |

- The title is the action ("Ajouter un client"); the main button repeats the verb ("Ajouter").
- Confirmation: the title is a question ("Supprimer ce bon ?"), the text gives the consequence, the buttons are "Annuler" and the red action.
- Never two dialogs stacked. Close with the cross, Échap or a click outside; if the form was filled in, ask "Abandonner les modifications ?" first.
- The cursor goes to the first field when the dialog opens.
- 3 sizes: small (confirmation), normal (form), large (preview or table).
- No pop-up the user did not ask for while they work.
- Phone: full screen or a bottom sheet.

### Forms

- The label is above the field. Optional fields are marked "(facultatif)"; no stars.
- One column by default. Two fields side by side only when they are short and go together (Date + Numéro, Quantité + Prix unitaire, Téléphone + E-mail). At most 2 per row in a normal dialog, 3 in a large dialog or a full page, 1 on the phone, never 4: 4 values per row is a small table inside the form (invoice lines, for example).
- The order follows the task: who, what, how much, when, then notes and the attachment last. More than 6 fields: small group titles ("Client", "Livraison").
- Obvious values are filled in (today's date, the usual account).
- All fields have the same height. Amount field: the unit inside the field on the right, thousands spaces added while typing. The computed result ("Total TTC : 1 475 000 FCFA") is shown in bold at the bottom, just above the buttons, never as an editable field.
- Attachment: a full-width rectangle with a dashed border, about two fields high, an icon and "Glissez un fichier ou cliquez pour choisir", accepted formats and maximum size in small text. Once a file is added, one line with its name, its size and a cross to remove it.
- Errors under the field, in red, with a red border, gone as soon as the field is edited.

### Placeholders

- A placeholder never replaces the label, never repeats it, and never holds important information (rules go in grey help text under the field). Clearly grey, a few words.
- Empty by default. Only an example when the format matters: phone "ex. 90 12 34 56", e-mail "ex. nom@entreprise.com", document number "ex. BE-0142", date "JJ/MM/AAAA". Never "0" in an amount or quantity field.
- Dropdown: "Choisir un client". Search: "Rechercher un client, un n° de bon…".

### States

- Loading: nothing under 0.3 s; a skeleton when a page opens (no full-screen spinner); the old content stays, slightly faded, while a filter or the period changes; a spinner in the button while saving; a message or a progress bar for long actions (export, import).
- Empty page, 3 different cases:
  - first use: an icon, one sentence on what the page is for, and the main button ("Ajouter votre premier bon");
  - no result (search or filter): "Aucun résultat pour « … »" and "Effacer les filtres", no Add button;
  - nothing in the period: "Aucune opération sur cette période" and a button to change the period.
- Errors: form errors under the field; a failed action shows a red toast with "Réessayer" and typed data is never lost; a page that does not load shows a simple sentence and "Recharger", never a blank screen or technical English; a forbidden page shows "Vous n'avez pas accès à cette page" and a back button.

### Report pages

1. Breadcrumb and title; on the right, the period and "Exporter" (Excel, PDF).
2. 3 or 4 summary cards with the comparison.
3. A chart only for a change over time (a monthly summary, for example).
4. Views and filters on the left, search on the right.
5. The table with its Total row; a click on a row opens the detail.
6. The export holds exactly what the screen shows, with the company name, the title, the period and the export date at the top.
7. The chosen period is remembered.
8. The page listing the reports groups them by theme (Ventes, Trésorerie, Clients…).

### Settings

- Section menu on the left, content on the right; the content is about 720 px wide.
- "Mon profil" (name, password) is in the profile menu; company settings are in "Paramètres", for admins only.
- Usual order: Entreprise, Utilisateurs et rôles, Préférences (numérotation, TVA, listes), Abonnement et facturation, Intégrations.
- Each section has a title and one short sentence.
- One "Enregistrer" button per section, at the bottom right; warn when leaving with unsaved changes. Switches apply at once, without a button.
- A "Zone dangereuse" at the very bottom, with a red border (close or delete the account).

### Phone and accessibility

- No horizontal scroll at 390 px; bottom navigation; lists as cards; full-screen forms.
- Text contrast of at least 4.5; everything can be done with the keyboard.