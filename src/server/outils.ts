import "server-only"
import { headers } from "next/headers"

export const OBL = "Obligatoire."
export const MDP = "8 caractères minimum."

/** Adresse de l'appli vue par le navigateur (liens des e-mails). */
export async function origine() {
  const h = await headers()
  const hote = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000"
  const proto = h.get("x-forwarded-proto") ?? (hote.startsWith("localhost") || hote.startsWith("127.") ? "http" : "https")
  return `${proto}://${hote}`
}

/** Valeurs texte d'un formulaire, sans espaces autour. */
export function lire<K extends string>(fd: FormData, ...cles: K[]): Record<K, string> {
  return Object.fromEntries(cles.map((c) => [c, String(fd.get(c) ?? "").trim()])) as Record<K, string>
}
