import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { utilisateurOuNull } from "@/server/contexte"
import { FormulaireNouveauMdp } from "./formulaire"

export const metadata: Metadata = { title: "Nouveau mot de passe" }

export default async function Reinitialiser() {
  if (!(await utilisateurOuNull())) redirect("/mot-de-passe-oublie?lien=expire")
  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Nouveau mot de passe</h1>
        <p className="text-sm text-muted-foreground">Choisissez un mot de passe d&apos;au moins 8 caractères.</p>
      </div>
      <FormulaireNouveauMdp />
    </>
  )
}
