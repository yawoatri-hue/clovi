import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { statut, type ObjetStatut } from "@/secteur-ecole/statuts"

/** Statut affiché depuis la table unique (spec §7.4). Toujours aligné à gauche. */
export function BadgeStatut({ objet, valeur, className }: { objet: ObjetStatut; valeur: string; className?: string }) {
  const s = statut(objet, valeur)
  return (
    <Badge variant={s.variante} className={cn(s.barre && "line-through", className)}>
      {s.libelle}
    </Badge>
  )
}
