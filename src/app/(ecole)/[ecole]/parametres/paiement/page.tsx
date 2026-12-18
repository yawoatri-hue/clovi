import type { Metadata } from "next"

import { contexteParametres } from "@/server/parametres"
import { PagePaiement } from "./reglages"

export const metadata: Metadata = { title: "Paiement" }

export default async function Paiement({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, ecole } = await contexteParametres(slug, "paiement")
  const [{ data: e }, { data: compte }, { data: annee }] = await Promise.all([
    supabase.from("ecoles").select("modes_acceptes, payer_enfant_par_enfant, recu_prefixe").eq("id", ecole.id).single(),
    supabase.from("comptes_marchands").select("agregateur, identifiant_affiche, relie_le").eq("ecole_id", ecole.id).eq("statut", "relie").maybeSingle(),
    supabase.from("annees_scolaires").select("debut").eq("ecole_id", ecole.id).eq("statut", "ouverte").maybeSingle(),
  ])
  const an = annee ? Number(annee.debut.slice(0, 4)) : new Date().getFullYear()
  const { data: compteur } = await supabase.from("compteurs").select("prochain, dernier_utilise").eq("ecole_id", ecole.id).eq("type", "recu").eq("annee", an).maybeSingle()
  return (
    <PagePaiement
      slug={slug}
      fuseau={ecole.fuseau}
      compte={compte ? { agregateur: compte.agregateur, identifiant: compte.identifiant_affiche, relieLe: compte.relie_le } : null}
      modes={e!.modes_acceptes}
      enfantParEnfant={e!.payer_enfant_par_enfant}
      recu={{ prefixe: e!.recu_prefixe, prochain: compteur?.prochain ?? 1, annee: an }}
    />
  )
}
