import type { Metadata } from "next"

import { urlImage } from "@/server/contexte"
import { contexteParametres } from "@/server/parametres"
import { telephoneNational } from "@/lib/format"
import { FormulaireProfil } from "./formulaire"

export const metadata: Metadata = { title: "Mon profil" }

export default async function Profil({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { profil, ecole } = await contexteParametres(slug, "profil")
  return (
    <FormulaireProfil
      slug={slug}
      pays={ecole.pays}
      indicatif={ecole.indicatif}
      profil={{
        prenom: profil.prenom,
        nom: profil.nom,
        email: profil.email,
        telephone: telephoneNational(profil.telephone),
        photo: urlImage(profil.photo_chemin),
      }}
    />
  )
}
