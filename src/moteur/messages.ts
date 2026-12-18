// Rendu d'un message (spec §8.5). Le moteur ne connaît pas le mot « école » dans ses noms :
// il parle de payeur, de bénéficiaires et d'émetteur.
import { montant as fmtMontant, nbJours } from "@/lib/format"

export const LIMITE_CARACTERES = 1024

export type Beneficiaire = { prenom: string; groupe?: string | null }

export type DonneesMessage = {
  civilite: "M." | "Mme"
  nomPayeur?: string | null
  beneficiaires: Beneficiaire[]
  objets: string[] // « la tranche 2 de scolarité », « la cantine de janvier »
  montant: number
  echeance?: string | null // JJ/MM/AAAA, la plus ancienne
  jours?: number | null
  lienPaiement?: string | null // vide = pas de compte marchand : la phrase du lien est retirée
  emetteur: string // nom de l'école
  contactEmetteur: string // « M. Amouzou (économe), +228 90 12 34 56 »
  numeroRecu?: string | null
  lienRecu?: string | null
  datePaiement?: string | null
}

/** Nom lisible de chaque balise (pastilles grises de Modèles de messages). */
export const NOMS_BALISES: Record<string, string> = {
  "{civilite} {nom_parent}": "Parent",
  "{prenom_eleve} ({classe})": "Élève et classe",
  "{civilite}": "Civilité",
  "{nom_parent}": "Parent",
  "{prenom_eleve}": "Élève",
  "{classe}": "Classe",
  "{frais}": "Frais",
  "{montant}": "Montant",
  "{echeance}": "Date d'échéance",
  "{jours}": "Nombre de jours",
  "{lien_paiement}": "Lien de paiement",
  "{ecole}": "Nom de l'école",
  "{contact_ecole}": "Contact de l'école",
  "{numero_recu}": "N° du reçu",
  "{lien_recu}": "Lien du reçu",
  "{date_paiement}": "Date du paiement",
}

/** Découpe un texte en morceaux : texte simple ou balise (groupes « {civilite} {nom_parent} » et « {prenom_eleve} ({classe}) » d'un seul tenant). */
export function decouperBalises(texte: string): { texte: string; balise?: string }[] {
  const parts = texte.split(/(\{civilite\} \{nom_parent\}|\{prenom_eleve\} \(\{classe\}\)|\{\w+\})/)
  return parts
    .map((p, i) => (i % 2 === 1 ? { texte: p, balise: NOMS_BALISES[p] ?? p } : { texte: p }))
    .filter((p) => p.texte !== "")
}

/** « Kossi (CM2 A) et Ama (CE2) » ; au-delà de 4 : « Kossi, Ama, Efua et 2 autres enfants ». */
export function listeBeneficiaires(b: Beneficiaire[]): string {
  const un = (x: Beneficiaire) => (x.groupe ? `${x.prenom} (${x.groupe})` : x.prenom)
  if (b.length === 0) return ""
  if (b.length > 4) {
    const reste = b.length - 3
    return `${b.slice(0, 3).map((x) => x.prenom).join(", ")} et ${reste} autres enfants`
  }
  return joindre(b.map(un))
}

/** « a, b et c ». */
export function joindre(liste: string[]): string {
  if (liste.length <= 1) return liste[0] ?? ""
  return `${liste.slice(0, -1).join(", ")} et ${liste[liste.length - 1]}`
}

/** Nom du payeur : « M. Mensah » ; sans nom : « Monsieur » ou « Madame ». */
export function nomPayeur(civilite: "M." | "Mme", nom?: string | null): string {
  const n = (nom ?? "").trim()
  if (!n) return civilite === "Mme" ? "Madame" : "Monsieur"
  return `${civilite} ${n}`
}

const capitaliser = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/**
 * Rend le texte final. `gras` = étoiles WhatsApp autour du montant et de la date d'échéance (jamais autour du lien).
 * Si le lien de paiement est vide, la ligne qui le contient est retirée.
 */
export function rendreMessage(texte: string, d: DonneesMessage, options: { gras?: boolean } = {}): string {
  const gras = options.gras ?? true
  const g = (s: string) => (gras && s ? `*${s}*` : s)
  const valeurs: Record<string, string> = {
    "{civilite} {nom_parent}": nomPayeur(d.civilite, d.nomPayeur),
    "{prenom_eleve} ({classe})": listeBeneficiaires(d.beneficiaires),
    "{civilite}": d.civilite,
    "{nom_parent}": (d.nomPayeur ?? "").trim(),
    "{prenom_eleve}": joindre(d.beneficiaires.map((b) => b.prenom)),
    "{classe}": joindre(d.beneficiaires.map((b) => b.groupe ?? "").filter(Boolean)),
    "{frais}": joindre(d.objets),
    "{montant}": g(fmtMontant(d.montant)),
    "{echeance}": g(d.echeance ?? ""),
    "{jours}": d.jours != null ? nbJours(d.jours) : "",
    "{lien_paiement}": d.lienPaiement ?? "",
    "{ecole}": d.emetteur,
    "{contact_ecole}": d.contactEmetteur,
    "{numero_recu}": d.numeroRecu ?? "",
    "{lien_recu}": d.lienRecu ?? "",
    "{date_paiement}": d.datePaiement ?? "",
  }
  let lignes = texte.split("\n")
  if (!d.lienPaiement) {
    lignes = lignes.filter((l) => !l.includes("{lien_paiement}"))
    // pas de double ligne vide après le retrait
    lignes = lignes.filter((l, i) => !(l.trim() === "" && (lignes[i - 1]?.trim() ?? "") === ""))
  }
  const rendu = lignes
    .join("\n")
    .replace(/\{civilite\} \{nom_parent\}|\{prenom_eleve\} \(\{classe\}\)|\{\w+\}/g, (b) => valeurs[b] ?? b)
    .replace(/(^|\n)(\*?)([a-zà-ÿ])/g, (_, a, e, c) => a + e + capitaliser(c))
  return rendu.length > LIMITE_CARACTERES ? rendu.slice(0, LIMITE_CARACTERES - 1) + "…" : rendu
}

/** Morceaux pour l'aperçu WhatsApp : texte, gras (*…*) et liens. */
export function morceauxApercu(rendu: string): { texte: string; gras?: boolean; lien?: boolean }[] {
  const out: { texte: string; gras?: boolean; lien?: boolean }[] = []
  const re = /(\*[^*\n]+\*|(?:https?:\/\/)?clovi\.online\/[^\s]+)/g
  let i = 0
  for (const m of rendu.matchAll(re)) {
    if (m.index! > i) out.push({ texte: rendu.slice(i, m.index) })
    const t = m[0]
    out.push(t.startsWith("*") ? { texte: t.slice(1, -1), gras: true } : { texte: t, lien: true })
    i = m.index! + t.length
  }
  if (i < rendu.length) out.push({ texte: rendu.slice(i) })
  return out
}
