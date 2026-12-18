import type { Metadata } from "next"

import type { Module, Niveau } from "@/secteur-ecole/modules"
import { contexteParametres } from "@/server/parametres"
import { urlImage } from "@/server/contexte"
import { ListeMembres, type LigneMembre } from "./liste"

export const metadata: Metadata = { title: "Membres et accès" }

export default async function Membres({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, ecole, membre: moi } = await contexteParametres(slug, "membres")
  const { data } = await supabase
    .from("membres")
    .select("id, email, role, acces, statut, user_id, cree_le, profils:user_id(prenom, nom, photo_chemin)")
    .eq("ecole_id", ecole.id)
    .neq("statut", "desactive")
    .order("role")
    .order("cree_le")
  const lignes: LigneMembre[] = (data ?? []).map((m) => {
    const p = m.profils as unknown as { prenom: string; nom: string; photo_chemin: string | null } | null
    const nom = p ? `${p.prenom} ${p.nom}`.trim() : ""
    return {
      id: m.id,
      nom: nom || m.email,
      email: m.email,
      photo: urlImage(p?.photo_chemin),
      role: m.role as LigneMembre["role"],
      acces: m.acces as Partial<Record<Module, Niveau>>,
      statut: m.statut as LigneMembre["statut"],
      moi: m.id === moi.id,
    }
  })
  return <ListeMembres slug={slug} lignes={lignes} />
}
