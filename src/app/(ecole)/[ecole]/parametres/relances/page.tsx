import type { Metadata } from "next"

import type { ReglageRappel } from "@/secteur-ecole/rappels"
import { contexteParametres } from "@/server/parametres"
import { PageRelances } from "./reglages"

export const metadata: Metadata = { title: "Relances" }

export default async function Relances({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, ecole } = await contexteParametres(slug, "relances")
  const [{ data: e }, { data: rappels }, { data: pauses }] = await Promise.all([
    supabase.from("ecoles").select("mode_envoi, consentement_parents, reessayer_echec, prevenir_echecs, jours_envoi").eq("id", ecole.id).single(),
    supabase.from("rappels").select("id, ordre, moment, jours, heure, version, actif").eq("ecole_id", ecole.id).order("ordre"),
    supabase.from("pauses_ecole").select("du, au").eq("ecole_id", ecole.id).order("du").limit(1),
  ])
  return (
    <PageRelances
      slug={slug}
      reglages={{
        mode: e!.mode_envoi as "manuel" | "automatique",
        consentement: e!.consentement_parents,
        reessayer: e!.reessayer_echec,
        prevenir: e!.prevenir_echecs,
        jours: e!.jours_envoi,
      }}
      rappels={(rappels ?? []).map((r) => ({ ...r, heure: String(r.heure).slice(0, 5) })) as (ReglageRappel & { id: string })[]}
      pause={pauses?.[0] ?? null}
    />
  )
}
