import type { Metadata } from "next"

import { telephoneNational } from "@/lib/format"
import { urlImage } from "@/server/contexte"
import { contexteParametres } from "@/server/parametres"
import { FormulaireEcole } from "./formulaire"

export const metadata: Metadata = { title: "École" }

export default async function ParametresEcole({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, ecole } = await contexteParametres(slug, "ecole")
  const { data: e } = await supabase
    .from("ecoles")
    .select("nom, pays, ville, adresse, contact_civilite, contact_nom, contact_fonction, contact_telephone, identifiants_legaux, logo_chemin")
    .eq("id", ecole.id)
    .single()
  return (
    <FormulaireEcole
      slug={slug}
      ecoleId={ecole.id}
      indicatif={ecole.indicatif}
      ecole={{
        nom: e!.nom,
        pays: e!.pays,
        ville: e!.ville ?? "",
        adresse: e!.adresse ?? "",
        contactCivilite: e!.contact_civilite,
        contactNom: e!.contact_nom,
        contactFonction: e!.contact_fonction,
        contactTelephone: telephoneNational(e!.contact_telephone),
        identifiants: (e!.identifiants_legaux ?? []) as { nom: string; numero: string }[],
        logo: urlImage(e!.logo_chemin),
      }}
    />
  )
}
