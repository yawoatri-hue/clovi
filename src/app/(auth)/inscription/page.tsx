import type { Metadata } from "next"

import { utilisateurOuNull } from "@/server/contexte"
import { FormulaireInscription } from "./formulaire"

export const metadata: Metadata = { title: "Créer un compte école" }

export default async function Inscription() {
  const moi = await utilisateurOuNull()
  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Créer un compte école</h1>
        <p className="text-sm text-muted-foreground">
          {moi ? "Indiquez le nom et le pays de votre école." : "30 jours d'essai, sans carte bancaire."}
        </p>
      </div>
      <FormulaireInscription connecte={!!moi} />
    </>
  )
}
