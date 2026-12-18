import { HourglassIcon } from "lucide-react"

import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { EtatVide } from "@/components/produit/etat-vide"

/** Module pas encore construit (lots suivants). */
export function ModuleAVenir({ titre }: { titre: string }) {
  return (
    <Page>
      <EnTetePage titre={titre} />
      <EtatVide icone={HourglassIcon} titre="Bientôt disponible" description="Ce module est en cours de construction." className="mt-6" />
    </Page>
  )
}
