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

## Next.js 16
@AGENTS.md
