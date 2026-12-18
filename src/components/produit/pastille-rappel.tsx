import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/** Libellé J-x d'un rappel : indigo clair, gris si le rappel est coupé. */
export function PastilleRappel({ libelle, actif = true, className }: { libelle: string; actif?: boolean; className?: string }) {
  return (
    <Badge
      variant="secondary"
      className={cn("h-6 min-w-12 rounded-md px-2 font-semibold tabular-nums", actif ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground", className)}
    >
      {libelle}
    </Badge>
  )
}
