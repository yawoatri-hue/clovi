// Sections de Paramètres côté école (prototype 2.1 à 2.9), dans l'ordre du menu.
export const SECTIONS_PARAMETRES = [
  { cle: "profil", libelle: "Mon profil" },
  { cle: "ecole", libelle: "École" },
  { cle: "membres", libelle: "Membres et accès" },
  { cle: "relances", libelle: "Relances" },
  { cle: "modeles", libelle: "Modèles de messages" },
  { cle: "paiement", libelle: "Paiement" },
  { cle: "annee", libelle: "Année scolaire" },
  { cle: "abonnement", libelle: "Abonnement" },
] as const

export type CleSection = (typeof SECTIONS_PARAMETRES)[number]["cle"]
