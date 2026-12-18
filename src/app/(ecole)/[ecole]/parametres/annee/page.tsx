import type { Metadata } from "next"

import { contexteParametres } from "@/server/parametres"
import { PageAnnee, type Classe, type Cycle } from "./reglages"

export const metadata: Metadata = { title: "Année scolaire" }

export default async function Annee({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, ecole } = await contexteParametres(slug, "annee")
  const { data: annee } = await supabase.from("annees_scolaires").select("id, nom, debut, fin").eq("ecole_id", ecole.id).eq("statut", "ouverte").maybeSingle()
  const [{ data: cycles }, { data: classes }] = await Promise.all([
    supabase.from("cycles").select("id, nom, couleur, ordre").eq("ecole_id", ecole.id).order("ordre"),
    annee ? supabase.from("classes").select("id, nom, niveau, cycle_id, ordre, classe_suivante_id").eq("annee_id", annee.id).order("ordre") : Promise.resolve({ data: [] }),
  ])
  return (
    <PageAnnee
      slug={slug}
      annee={annee}
      cycles={(cycles ?? []) as Cycle[]}
      classes={((classes ?? []) as { id: string; nom: string; niveau: string; cycle_id: string; ordre: number; classe_suivante_id: string | null }[]).map(
        (c): Classe => ({ id: c.id, nom: c.nom, niveau: c.niveau, cycleId: c.cycle_id, ordre: c.ordre, suivanteId: c.classe_suivante_id })
      )}
    />
  )
}
