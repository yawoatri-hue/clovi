import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Logo } from "@/components/produit/logo"
import { initiales } from "@/lib/format"
import { mesEcoles, urlImage } from "@/server/contexte"

export const metadata: Metadata = { title: "Changer d'école" }

/** Changer d'école : mène au même écran dans l'autre école. */
export default async function ChangerEcole({ searchParams }: { searchParams: Promise<{ depuis?: string }> }) {
  const { depuis } = await searchParams
  const ecoles = await mesEcoles()
  const suite = (depuis ?? "").split("/").slice(2).join("/") || "accueil"
  return (
    <div className="flex min-h-svh items-center justify-center bg-background p-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <Logo className="-ml-2" />
          <CardTitle className="text-xl">Changer d&apos;école</CardTitle>
          <CardDescription>Choisissez l&apos;école à ouvrir.</CardDescription>
        </CardHeader>
        <CardContent>
          <ItemGroup className="rounded-lg border">
            {ecoles.map((e) => (
              <Item key={e.id} size="sm" render={<Link href={`/${e.slug}/${suite}`} />}>
                <ItemMedia>
                  <Avatar className="rounded-md after:rounded-md">
                    {e.logo_chemin && <AvatarImage src={urlImage(e.logo_chemin)!} alt="" className="rounded-md" />}
                    <AvatarFallback className="rounded-md bg-warning/15 text-warning">{initiales(e.nom)}</AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{e.nom}</ItemTitle>
                </ItemContent>
                <ItemActions>
                  <ChevronRightIcon className="size-4 text-muted-foreground" />
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>
        </CardContent>
      </Card>
    </div>
  )
}
