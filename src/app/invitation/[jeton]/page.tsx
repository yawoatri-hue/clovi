import type { Metadata } from "next"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Logo } from "@/components/produit/logo"
import { MODULES, NIVEAUX, type Niveau } from "@/secteur-ecole/modules"
import { empreinte } from "@/server/jetons"
import { clientServeur } from "@/server/supabase"
import { FormulaireInvitation } from "./formulaire"

export const metadata: Metadata = { title: "Rejoindre l'école" }

export default async function Invitation({ params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params
  const supabase = await clientServeur()
  const { data } = await supabase.rpc("lire_invitation", { p_jeton_hash: empreinte(jeton) })
  const inv = data?.[0]
  const acces = (inv?.acces ?? {}) as Record<string, Niveau>
  const lignes = MODULES.filter((m) => (acces[m.cle] ?? "aucun") !== "aucun")

  return (
    <div className="flex min-h-svh items-center justify-center bg-background p-10">
      <Card className="w-full max-w-lg">
        {!inv || !inv.valide ? (
          <CardHeader>
            <Logo />
            <CardTitle className="text-xl">Invitation expirée</CardTitle>
            <CardDescription>Cette invitation n&apos;est plus valable. Demandez-en une nouvelle à l&apos;administrateur de l&apos;école.</CardDescription>
          </CardHeader>
        ) : (
          <>
            <CardHeader>
              <Logo />
              <CardTitle className="text-xl">Rejoindre {inv.ecole_nom}</CardTitle>
              <CardDescription>{inv.invite_par} vous invite à rejoindre l&apos;espace de l&apos;école.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium">Vos accès</span>
                <ItemGroup className="rounded-lg border">
                  {lignes.map((m) => (
                    <Item key={m.cle} size="sm">
                      <ItemContent>
                        <ItemTitle>{m.libelle}</ItemTitle>
                      </ItemContent>
                      <Badge variant="secondary">{NIVEAUX.find((n) => n.valeur === acces[m.cle])?.libelle}</Badge>
                    </Item>
                  ))}
                </ItemGroup>
              </div>
              <FormulaireInvitation jeton={jeton} email={inv.email} compteExiste={inv.compte_existe} />
            </CardContent>
          </>
        )}
      </Card>
    </div>
  )
}
