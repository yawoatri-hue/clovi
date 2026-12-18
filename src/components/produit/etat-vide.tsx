import type { LucideIcon } from "lucide-react"

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/** État vide (3 cas : première fois, aucun résultat, rien sur la période). */
export function EtatVide({
  icone: Icone,
  titre,
  description,
  action,
  cadre = true,
  className,
}: {
  icone: LucideIcon | React.ComponentType<React.SVGProps<SVGSVGElement>>
  titre: string
  description?: string
  action?: React.ReactNode
  cadre?: boolean
  className?: string
}) {
  return (
    <Empty className={cn(cadre && "border border-dashed", className)}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icone />
        </EmptyMedia>
        <EmptyTitle>{titre}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  )
}

/** Squelette de page : mêmes blocs que la page chargée, titres tout de suite, valeurs en Skeleton. */
export function Chargement({ titre, lignes = 6 }: { titre?: string; lignes?: number }) {
  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 p-8" aria-busy="true">
      {titre ? <h1 className="text-2xl font-semibold tracking-tight">{titre}</h1> : <Skeleton className="h-8 w-48" />}
      <Skeleton className="h-4 w-80" />
      <div className="mt-4 flex flex-col gap-3">
        {Array.from({ length: lignes }, (_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    </main>
  )
}
