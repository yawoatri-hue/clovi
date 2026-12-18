// Modules de l'appli école et droits par module (spec §5.1).

export type Module = "accueil" | "eleves" | "frais" | "paiements" | "relances" | "recus" | "rapports"
export type Niveau = "aucun" | "voir" | "modifier"

export const MODULES: { cle: Module; libelle: string; chemin: string }[] = [
  { cle: "accueil", libelle: "Accueil", chemin: "accueil" },
  { cle: "eleves", libelle: "Élèves", chemin: "eleves" },
  { cle: "frais", libelle: "Frais", chemin: "frais" },
  { cle: "paiements", libelle: "Paiements", chemin: "paiements" },
  { cle: "relances", libelle: "Relances", chemin: "relances" },
  { cle: "recus", libelle: "Reçus", chemin: "recus" },
  { cle: "rapports", libelle: "Rapports", chemin: "rapports" },
]

export const NIVEAUX: { valeur: Niveau; libelle: string }[] = [
  { valeur: "aucun", libelle: "Aucun" },
  { valeur: "voir", libelle: "Voir" },
  { valeur: "modifier", libelle: "Voir et modifier" },
]

export type Droits = { role: "administrateur" | "membre"; acces: Partial<Record<Module, Niveau>> }

/** Même règle que la fonction SQL droit() : administrateur = tout ; Paramètres = administrateur seulement. */
export function aDroit(d: Droits, module: Module | "parametres", niveau: "voir" | "modifier"): boolean {
  if (d.role === "administrateur") return true
  if (module === "parametres") return false
  const n = d.acces[module] ?? "aucun"
  return niveau === "voir" ? n === "voir" || n === "modifier" : n === "modifier"
}

/** Résumé des accès d'un membre : « Élèves, Paiements, Relances », « Accueil (voir) ». */
export function resumeAcces(d: Droits): string {
  if (d.role === "administrateur") return "Tous les modules"
  const ouverts = MODULES.filter((m) => (d.acces[m.cle] ?? "aucun") !== "aucun")
  if (!ouverts.length) return "Aucun module"
  const tousVoir = ouverts.every((m) => d.acces[m.cle] === "voir")
  if (tousVoir) return `${ouverts.map((m) => m.libelle).join(", ")} (voir)`
  return ouverts.map((m) => (d.acces[m.cle] === "voir" ? `${m.libelle} (voir)` : m.libelle)).join(", ")
}

export const ACCES_PAR_DEFAUT: Record<Module, Niveau> = {
  accueil: "voir",
  eleves: "modifier",
  frais: "aucun",
  paiements: "modifier",
  relances: "modifier",
  recus: "voir",
  rapports: "voir",
}
