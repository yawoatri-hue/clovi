// Constantes partagées (spec §6.2 et §4). Une seule source pour les limites et la valeur vide.

/** Valeur vide affichée partout : tiret court, en gris (spec principe 11). */
export const VIDE = "-"

/** Images acceptées (photo, logo) : mêmes règles et mêmes messages dans le navigateur et sur le serveur. */
export const TYPES_IMAGE: readonly string[] = ["image/png", "image/jpeg", "image/webp"]
export const MSG_FORMAT = "Format non accepté : PNG, JPG ou WEBP."
export const MSG_POIDS = "Image trop lourde : 2 Mo maximum."

export const LIMITES = {
  rappels: 5,
  joursRappelMin: 1,
  joursRappelMax: 60,
  importLignes: 5000,
  importOctets: 5 * 1024 * 1024,
  imageOctets: 2 * 1024 * 1024,
  captureOctets: 5 * 1024 * 1024,
  motDePasseMin: 8,
  identifiantsLegaux: 6,
  identifiantNom: 30,
  identifiantNumero: 60,
  administrateurs: 2,
  invitationJours: 7,
  parPage: 50,
} as const

/** Pays proposés (spec §2.3) : indicatif et fuseau déduits. */
export const PAYS = [
  { code: "TG", nom: "Togo", indicatif: "+228", fuseau: "Africa/Lome" },
  { code: "BJ", nom: "Bénin", indicatif: "+229", fuseau: "Africa/Porto-Novo" },
  { code: "CI", nom: "Côte d'Ivoire", indicatif: "+225", fuseau: "Africa/Abidjan" },
  { code: "SN", nom: "Sénégal", indicatif: "+221", fuseau: "Africa/Dakar" },
  { code: "BF", nom: "Burkina Faso", indicatif: "+226", fuseau: "Africa/Ouagadougou" },
  { code: "ML", nom: "Mali", indicatif: "+223", fuseau: "Africa/Bamako" },
  { code: "NE", nom: "Niger", indicatif: "+227", fuseau: "Africa/Niamey" },
  { code: "GW", nom: "Guinée-Bissau", indicatif: "+245", fuseau: "Africa/Bissau" },
] as const

export type CodePays = (typeof PAYS)[number]["code"]

export function paysDe(code: string) {
  return PAYS.find((p) => p.code === code)
}

export const VERSION_APPLI = "1.0.0"
