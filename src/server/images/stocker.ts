import "server-only"

import { clientAdmin } from "@/server/supabase"

// Seul le serveur écrit dans l'espace public des images, après vérification et ré-encodage (§9.2).
const ESPACE = "images-publiques"

export async function stockerImage(chemin: string, webp: Buffer) {
  return clientAdmin().storage.from(ESPACE).upload(chemin, webp, { contentType: "image/webp", cacheControl: "31536000", upsert: false })
}

export async function retirerImage(chemin: string | null | undefined) {
  if (chemin) await clientAdmin().storage.from(ESPACE).remove([chemin])
}

export function urlPublique(chemin: string) {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${ESPACE}/${chemin}`
}
