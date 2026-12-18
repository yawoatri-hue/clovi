import "server-only"
import { notFound } from "next/navigation"

import type { CleSection } from "@/secteur-ecole/parametres"
import { ecoleCourante } from "@/server/contexte"

/** Contexte d'une page de Paramètres : sections réservées à l'administration, sauf Mon profil (§5.1). */
export async function contexteParametres(slug: string, section: CleSection) {
  const c = await ecoleCourante(slug)
  if (section !== "profil" && c.membre.role !== "administrateur") notFound()
  return c
}
