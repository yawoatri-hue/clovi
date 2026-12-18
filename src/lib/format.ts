// SEUL fichier de formatage de Clovi (spec §6.2) : montants, dates, heures, téléphones, pourcentages, numéros.
import { TZDate } from "@date-fns/tz"
import { format as formatDate, differenceInCalendarDays } from "date-fns"
import { fr } from "date-fns/locale"
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js"

import { VIDE } from "@/lib/constantes"

/** Espace insécable fine, séparateur des milliers. */
export const ESPACE_FINE = "\u202F"

const vide = (v: unknown) => v === null || v === undefined || v === ""

/** 1250000 → « 1 250 000 » (nombre seul, colonnes « (FCFA) »). */
export function nombre(n: number | bigint | null | undefined): string {
  if (vide(n)) return VIDE
  const v = typeof n === "bigint" ? n : BigInt(Math.trunc(Number(n)))
  const neg = v < 0n
  const s = (neg ? -v : v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ESPACE_FINE)
  return neg ? `-${s}` : s
}

/** 1250000 → « 1 250 000 FCFA ». */
export function montant(n: number | bigint | null | undefined): string {
  if (vide(n)) return VIDE
  return `${nombre(n)} FCFA`
}

/** Remise : « - 15 000 ». */
export function remise(n: number | bigint | null | undefined): string {
  if (vide(n)) return VIDE
  const v = typeof n === "bigint" ? n : BigInt(Math.trunc(Number(n)))
  return `- ${nombre(v < 0n ? -v : v)}`
}

/** Montant abrégé (graphiques et cartes seulement, règle 3.16) : « 1,14 M », « 150 k ». */
export function montantAbrege(n: number | null | undefined, unite = false): string {
  if (vide(n)) return VIDE
  const v = Number(n)
  const abs = Math.abs(v)
  let s: string
  if (abs >= 1_000_000) {
    const m = abs / 1_000_000
    const dec = m >= 100 ? 0 : m >= 10 ? 1 : 2
    s = `${trimZeros(m.toFixed(dec)).replace(".", ",")} M`
  } else if (abs >= 1_000) {
    const k = abs / 1_000
    const dec = k >= 100 ? 0 : k >= 10 ? 1 : 2
    s = `${trimZeros(k.toFixed(dec)).replace(".", ",")} k`
  } else {
    s = String(Math.round(abs))
  }
  return `${v < 0 ? "-" : ""}${s}${unite ? " FCFA" : ""}`
}

function trimZeros(s: string) {
  return s.includes(".") ? s.replace(/\.?0+$/, "") : s
}

/** Pourcentage : entier « 74 % » ; une décimale sur l'Accueil « 74,8 % ». */
export function pourcentage(v: number | null | undefined, decimales = 0): string {
  if (vide(v) || !Number.isFinite(Number(v))) return VIDE
  return `${Number(v).toFixed(decimales).replace(".", ",")}${ESPACE_FINE}%`
}

/** Évolution d'un taux en points : « 3 pts » ; Accueil « 3,1 pts ». */
export function points(v: number | null | undefined, decimales = 0): string {
  if (vide(v) || !Number.isFinite(Number(v))) return VIDE
  return `${Math.abs(Number(v)).toFixed(decimales).replace(".", ",")} pts`
}

/** Délai : « 2,4 jours ». */
export function delai(jours: number | null | undefined): string {
  if (vide(jours)) return VIDE
  const v = Number(jours)
  return `${v.toFixed(1).replace(".", ",")} jour${v >= 2 ? "s" : ""}`
}

/** « 3 jours », « 1 jour ». */
export function nbJours(n: number): string {
  return `${n} jour${Math.abs(n) > 1 ? "s" : ""}`
}

type DateEntree = Date | string | number | null | undefined

function enDate(d: DateEntree, fuseau?: string): Date | null {
  if (vide(d)) return null
  // « AAAA-MM-JJ » : date sans heure, prise telle quelle (pas de décalage de fuseau)
  if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) {
    const [a, m, j] = d.split("-").map(Number)
    return new Date(a, m - 1, j)
  }
  const x = d instanceof Date ? d : new Date(d as string | number)
  if (Number.isNaN(x.getTime())) return null
  return fuseau ? new TZDate(x, fuseau) : x
}

/** JJ/MM/AAAA. */
export function date(d: DateEntree, fuseau?: string): string {
  const x = enDate(d, fuseau)
  return x ? formatDate(x, "dd/MM/yyyy") : VIDE
}

/** HH:MM en 24 h. */
export function heure(d: DateEntree, fuseau?: string): string {
  const x = enDate(d, fuseau)
  return x ? formatDate(x, "HH:mm") : VIDE
}

/** « 13/12/2026 à 10:42 ». */
export function dateHeure(d: DateEntree, fuseau?: string): string {
  const x = enDate(d, fuseau)
  return x ? `${formatDate(x, "dd/MM/yyyy")} à ${formatDate(x, "HH:mm")}` : VIDE
}

/** Historique : « Aujourd'hui », « Hier », sinon « 15 décembre ». */
export function jourHistorique(d: DateEntree, fuseau?: string, maintenant: Date = new Date()): string {
  const x = enDate(d, fuseau)
  if (!x) return VIDE
  const ref = fuseau ? new TZDate(maintenant, fuseau) : maintenant
  const ecart = differenceInCalendarDays(ref, x)
  if (ecart === 0) return "Aujourd'hui"
  if (ecart === 1) return "Hier"
  return formatDate(x, x.getFullYear() === ref.getFullYear() ? "d MMMM" : "d MMMM yyyy", { locale: fr })
}

/** « 08:00 », « 8h », « 8 », « 0830 » → « 08:00 » ; null si invalide. */
export function lireHeure(saisie: string): string | null {
  const m = saisie.trim().match(/^(\d{1,2})\s*(?:[:hH. ]\s*(\d{2})?)?$/) ?? saisie.trim().match(/^(\d{2})(\d{2})$/)
  if (!m) return null
  const h = Number(m[1])
  const mi = Number(m[2] ?? 0)
  if (h > 23 || mi > 59) return null
  return `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`
}

/** « 15/12/2026 » → « 2026-12-15 » ; null si invalide. */
export function lireDate(saisie: string): string | null {
  const m = saisie.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (!m) return null
  const [j, mo, a] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const d = new Date(a, mo - 1, j)
  if (d.getFullYear() !== a || d.getMonth() !== mo - 1 || d.getDate() !== j) return null
  return `${a}-${String(mo).padStart(2, "0")}-${String(j).padStart(2, "0")}`
}

/** Téléphone : « +228 90 45 67 12 » (indicatif + groupes de 2). */
export function telephone(e164: string | null | undefined): string {
  if (vide(e164)) return VIDE
  const n = parsePhoneNumberFromString(e164 as string)
  if (!n) return e164 as string
  const nat = n.nationalNumber.toString()
  const groupes = nat.match(/.{1,2}/g)?.join(" ") ?? nat
  return `+${n.countryCallingCode} ${groupes}`
}

export type ResultatTelephone = { ok: true; e164: string } | { ok: false; erreur: "Numéro incomplet." | "Numéro invalide." }

/** Saisie d'un téléphone : sans indicatif, celui du pays de l'école est ajouté. Stockage E.164. */
export function lireTelephone(saisie: string, pays: string): ResultatTelephone {
  const brut = saisie.replace(/[\s.\-()]/g, "")
  if (!brut) return { ok: false, erreur: "Numéro incomplet." }
  const n = parsePhoneNumberFromString(brut.startsWith("00") ? `+${brut.slice(2)}` : brut, pays as CountryCode)
  if (!n) return { ok: false, erreur: /^\+?\d+$/.test(brut) ? "Numéro incomplet." : "Numéro invalide." }
  if (n.isValid()) return { ok: true, e164: n.number }
  const attendu = n.country === pays || !n.country ? 8 : 8
  return { ok: false, erreur: n.nationalNumber.length < attendu ? "Numéro incomplet." : "Numéro invalide." }
}

/** Numéro de document : « REC-2026-0142 » (4 chiffres au moins). */
export function numeroDocument(prefixe: string, annee: number, n: number): string {
  return `${prefixe}-${annee}-${String(n).padStart(4, "0")}`
}

/** Initiales pour un avatar : « Afi Koffi » → « AK ». */
export function initiales(nom: string | null | undefined): string {
  const mots = (nom ?? "").trim().split(/\s+/).filter(Boolean)
  if (!mots.length) return "?"
  return ((mots[0][0] ?? "") + (mots.length > 1 ? mots[mots.length - 1][0] : "")).toUpperCase()
}

/** Saisie d'un montant : espaces pendant la frappe. « 150000 » → « 150 000 ». */
export function saisieMontant(saisie: string): string {
  const chiffres = saisie.replace(/\D/g, "").replace(/^0+(?=\d)/, "")
  return chiffres ? nombre(BigInt(chiffres)) : ""
}

/** « 150 000 » → 150000 ; null si vide. */
export function lireMontant(saisie: string): number | null {
  const chiffres = saisie.replace(/\D/g, "")
  return chiffres ? Number(chiffres) : null
}

/** Multiple de 5 (contrainte du mobile money, règle 3.1). */
export function estMultipleDe5(n: number): boolean {
  return Number.isInteger(n) && n % 5 === 0
}

/** Numéro sans indicatif, pour le remettre dans un champ : « +22890123456 » → « 90 12 34 56 ». */
export function telephoneNational(e164: string | null | undefined): string {
  if (vide(e164)) return ""
  const n = parsePhoneNumberFromString(e164 as string)
  if (!n) return e164 as string
  const nat = n.nationalNumber.toString()
  return nat.match(/.{1,2}/g)?.join(" ") ?? nat
}
