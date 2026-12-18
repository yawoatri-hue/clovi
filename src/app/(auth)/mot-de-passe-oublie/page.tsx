import type { Metadata } from "next"

import { FormulaireOubli } from "./formulaire"

export const metadata: Metadata = { title: "Mot de passe oublié" }

export default async function MotDePasseOublie({ searchParams }: { searchParams: Promise<{ lien?: string }> }) {
  const { lien } = await searchParams
  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Mot de passe oublié</h1>
        <p className="text-sm text-muted-foreground">Entrez votre e-mail. Vous recevrez un lien valable 1 heure.</p>
      </div>
      <FormulaireOubli lienExpire={lien === "expire"} />
    </>
  )
}
