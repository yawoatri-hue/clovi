import { InfoIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** Texte d'aide sous un champ : une seule ligne, 11 px, icône info (DESIGN.md). Rouge en cas d'erreur. */
export function AideChamp({ children, erreur = false, className }: { children: React.ReactNode; erreur?: boolean; className?: string }) {
  return (
    <span role={erreur ? "alert" : undefined} className={cn("flex items-center gap-1 text-[11px] leading-4", erreur ? "text-destructive" : "text-muted-foreground", className)}>
      <InfoIcon className="size-3 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </span>
  )
}
