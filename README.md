# Clovi

Recouvrement des frais scolaires : relances WhatsApp et paiement mobile money, au nom de l'école.

- Spec : `docs/SPEC.md` ; charte : `DESIGN.md` ; règles d'interface : `docs/REGLES-DESIGN.md`.
- Prototype validé : `prototype/` (ouvrir `prototype/index.html` avec un petit serveur, ex. `python3 -m http.server`).

## Lancer en local

```bash
pnpm install
pnpm exec supabase start        # base, authentification, stockage, boîte e-mail de test (Docker)
pnpm exec supabase db reset     # tables, droits, données de démonstration
cp .env.example .env.local      # puis coller les clés affichées par `supabase status`
pnpm dev                        # http://localhost:3000
```

Comptes de démonstration (mot de passe `Etoiles2026!`) : `afi.koffi@lesetoiles.tg` (administratrice), `k.amouzou@lesetoiles.tg`, `esi.lawson@lesetoiles.tg` (Accueil en lecture seule). Invitation en attente : `/invitation/demo-invitation-yao`. E-mails de test : http://127.0.0.1:54324.

## Tests

```bash
pnpm exec vitest run                                   # calculs, formats, messages, droits dans la base
CHROME_PATH=/usr/bin/google-chrome pnpm exec playwright test   # parcours dans le navigateur (appli lancée)
pnpm typecheck && pnpm lint
```
