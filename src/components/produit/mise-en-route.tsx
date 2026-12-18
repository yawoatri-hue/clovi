import Link from "next/link"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

export type EtapeMiseEnRoute = { titre: string; description: string; fait: boolean; action?: { libelle: string; href: string } }

/** Mise en route [1.1] : « 1 sur 4 », barre de progression, 4 étapes en lignes, bouton sur l'étape en cours. */
export function MiseEnRoute({ etapes }: { etapes: EtapeMiseEnRoute[] }) {
  const faites = etapes.filter((e) => e.fait).length
  const courante = etapes.findIndex((e) => !e.fait)
  return (
    <section className="mx-auto flex w-full max-w-[860px] flex-col gap-5 rounded-2xl border border-foreground/[0.08] bg-card px-7 pt-6 pb-7" aria-label="Mise en route">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Mise en route</span>
        <span className="text-sm text-muted-foreground tabular-nums">
          {faites} sur {etapes.length}
        </span>
      </div>
      <Progress value={(faites / etapes.length) * 100} aria-label="Progression de la mise en route" />
      <ol className="flex flex-col">
        {etapes.map((e, i) => (
          <li key={e.titre} className="flex items-center gap-4 border-b border-foreground/[0.06] py-3.5 last:border-0">
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                e.fait && "border-success/30 bg-success/15 text-success",
                i === courante && "border-primary text-primary"
              )}
            >
              {e.fait ? <CheckIcon className="size-3.5" /> : i + 1}
            </span>
            <div className="flex min-w-0 flex-col">
              <span className={cn("text-sm font-medium", e.fait && "text-muted-foreground line-through")}>{e.titre}</span>
              <span className="text-xs text-muted-foreground">{e.description}</span>
            </div>
            {i === courante && e.action && (
              <Button className="ml-auto" nativeButton={false} render={<Link href={e.action.href} />}>
                {e.action.libelle}
              </Button>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
