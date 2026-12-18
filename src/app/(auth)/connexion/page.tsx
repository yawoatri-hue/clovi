import type { Metadata } from "next"

import { FormulaireConnexion } from "./formulaire"

export const metadata: Metadata = { title: "Se connecter" }

export default async function Connexion({ searchParams }: { searchParams: Promise<{ suite?: string }> }) {
  const { suite } = await searchParams
  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Se connecter</h1>
        <p className="text-sm text-muted-foreground">Entrez votre e-mail et votre mot de passe.</p>
      </div>
      <FormulaireConnexion suite={suite} />
    </>
  )
}
