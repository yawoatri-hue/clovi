import type { Metadata } from "next"

import { telephone } from "@/lib/format"
import type { ReglageRappel } from "@/secteur-ecole/rappels"
import { contexteParametres } from "@/server/parametres"
import { PageModeles, type TexteClovi } from "./modeles"

export const metadata: Metadata = { title: "Modèles de messages" }

export default async function Modeles({ params, searchParams }: { params: Promise<{ ecole: string }>; searchParams: Promise<{ rappel?: string }> }) {
  const { ecole: slug } = await params
  const { rappel } = await searchParams
  const { supabase, ecole } = await contexteParametres(slug, "modeles")
  const [{ data: e }, { data: rappels }, { data: textes }, { count: comptes }] = await Promise.all([
    supabase.from("ecoles").select("nom, contact_civilite, contact_nom, contact_fonction, contact_telephone, version_confirmation").eq("id", ecole.id).single(),
    supabase.from("rappels").select("id, ordre, moment, jours, heure, version, actif").eq("ecole_id", ecole.id).order("ordre"),
    supabase.from("textes_clovi").select("moment, version, nom, texte").eq("actif", true).order("version"),
    supabase.from("comptes_marchands").select("id", { count: "exact", head: true }).eq("ecole_id", ecole.id).eq("statut", "relie"),
  ])
  const nomFamille = e!.contact_nom.trim().split(/\s+/).slice(-1)[0] ?? ""
  const contact = [`${e!.contact_civilite} ${nomFamille}`.trim() + (e!.contact_fonction ? ` (${e!.contact_fonction.toLowerCase()})` : ""), telephone(e!.contact_telephone)].filter(Boolean).join(", ")
  const choix = rappel === "confirmation" ? 6 : Math.min(6, Math.max(1, Number(rappel) || 1))
  return (
    <PageModeles
      slug={slug}
      choixInitial={choix}
      rappels={(rappels ?? []).map((r) => ({ ...r, heure: String(r.heure).slice(0, 5) })) as (ReglageRappel & { id: string })[]}
      textes={(textes ?? []) as TexteClovi[]}
      versionConfirmation={e!.version_confirmation}
      ecole={{ nom: e!.nom, contact, compteMarchand: (comptes ?? 0) > 0 }}
    />
  )
}
