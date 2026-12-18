import { CheckIcon } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Logo } from "@/components/produit/logo"

/** Écrans de compte au modèle de [1.2] : formulaire à gauche, panneau indigo à droite. */
export default function LayoutAuth({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-wrap bg-background">
      <div className="flex flex-[1_1_520px] items-center justify-center p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <Logo className="-ml-2" />
          {children}
        </div>
      </div>
      <div className="flex flex-[1_1_520px] items-center justify-center bg-primary p-10">
        <div className="flex max-w-md flex-col gap-6 text-primary-foreground">
          <h2 className="text-3xl font-semibold tracking-tight">Les frais scolaires rentrent, sans courir après les parents.</h2>
          <Card className="text-card-foreground">
            <CardContent>
              <Item size="sm" className="p-0">
                <ItemMedia variant="icon" className="size-9 rounded-md bg-success/10 text-success">
                  <CheckIcon />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Paiement reçu</ItemTitle>
                  <ItemDescription>M. Mensah, 292 500 FCFA, mobile money</ItemDescription>
                </ItemContent>
              </Item>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
