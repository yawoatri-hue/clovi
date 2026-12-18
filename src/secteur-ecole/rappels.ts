// Libellés des rappels (spec §2.3) : jamais enregistrés, toujours calculés depuis le réglage actuel.
import { nbJours } from "@/lib/format"

export type Moment = "avant" | "jour_meme" | "apres"

export type ReglageRappel = {
  ordre: number
  moment: Moment
  jours: number | null
  heure: string
  version: number
  actif: boolean
}

/** « J-7 », « J0 », « J+15 ». */
export function libelleRappel(r: Pick<ReglageRappel, "moment" | "jours">): string {
  if (r.moment === "jour_meme") return "J0"
  return r.moment === "avant" ? `J-${r.jours ?? 0}` : `J+${r.jours ?? 0}`
}

/** Phrase longue : « 7 jours avant l'échéance », « Le jour de l'échéance », « 1 jour après l'échéance ». */
export function phraseRappel(r: Pick<ReglageRappel, "moment" | "jours">): string {
  if (r.moment === "jour_meme") return "Le jour de l'échéance"
  return `${nbJours(r.jours ?? 0)} ${r.moment === "avant" ? "avant" : "après"} l'échéance`
}

/** « 1er rappel », « 2e rappel »… */
export function nomRappel(ordre: number): string {
  return ordre === 1 ? "1er rappel" : `${ordre}e rappel`
}

export const MOMENTS: { valeur: Moment; libelle: string; famille: string }[] = [
  { valeur: "avant", libelle: "Avant l'échéance", famille: "Avant l'échéance" },
  { valeur: "jour_meme", libelle: "Le jour même", famille: "Jour de l'échéance" },
  { valeur: "apres", libelle: "Après l'échéance", famille: "Après l'échéance" },
]

export function familleMoment(m: Moment): string {
  return MOMENTS.find((x) => x.valeur === m)?.famille ?? ""
}

/** Décalage en jours par rapport à l'échéance (J-7 → -7). */
export function decalage(r: Pick<ReglageRappel, "moment" | "jours">): number {
  if (r.moment === "jour_meme") return 0
  return r.moment === "avant" ? -(r.jours ?? 0) : r.jours ?? 0
}

/** Libellés en double parmi les rappels actifs (avertissement non bloquant, spec §4). */
export function libellesEnDouble(rappels: ReglageRappel[]): string[] {
  const vus = new Map<string, number>()
  for (const r of rappels.filter((x) => x.actif)) {
    const l = libelleRappel(r)
    vus.set(l, (vus.get(l) ?? 0) + 1)
  }
  return [...vus.entries()].filter(([, n]) => n > 1).map(([l]) => l)
}

export const JOURS_SEMAINE = [
  { n: 1, court: "Lun" },
  { n: 2, court: "Mar" },
  { n: 3, court: "Mer" },
  { n: 4, court: "Jeu" },
  { n: 5, court: "Ven" },
  { n: 6, court: "Sam" },
  { n: 7, court: "Dim" },
] as const
