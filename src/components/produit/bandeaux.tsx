"use client"

import * as React from "react"
import Link from "next/link"
import { InfoIcon, LockIcon, XIcon, LifeBuoyIcon } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** École en lecture seule, suspendue ou fermée (spec §4, dernière ligne). */
export function BandeauLectureSeule({ base, admin, statut }: { base: string; admin: boolean; statut: string }) {
  const texte =
    statut === "suspendue"
      ? "Abonnement impayé : le compte est en lecture seule."
      : statut === "fermee"
        ? "Le compte est fermé : les données seront supprimées dans 30 jours."
        : "Votre abonnement est terminé : le compte est en lecture seule."
  return (
    <div className="sticky top-0 z-40 px-4 pt-4">
      <Alert className="border-warning/30 bg-warning/10">
        <LockIcon className="text-warning" />
        <AlertTitle>{texte}</AlertTitle>
        {admin && (
          <AlertAction>
            <Button size="sm" variant="outline" nativeButton={false} render={<Link href={`${base}/parametres/abonnement`} />}>
              Voir l&apos;abonnement
            </Button>
          </AlertAction>
        )}
      </Alert>
    </div>
  )
}

/** Mode assistance : bandeau jaune or + « Quitter » (spec §5.3). */
export function BandeauAssistance({ ecole, quitter }: { ecole: string; quitter: () => void }) {
  return (
    <div className="sticky top-0 z-40 flex items-center gap-3 bg-assistance px-4 py-2 text-sm font-medium text-assistance-foreground">
      <LifeBuoyIcon className="size-4" />
      Mode assistance, {ecole}
      <Button size="sm" variant="outline" className="ml-auto" onClick={quitter}>
        Quitter
      </Button>
    </div>
  )
}

/** Information fermable. */
export function BandeauInfo({ titre, children, className }: { titre: string; children?: React.ReactNode; className?: string }) {
  const [ouvert, setOuvert] = React.useState(true)
  if (!ouvert) return null
  return (
    <Alert className={cn(className)}>
      <InfoIcon />
      <AlertTitle>{titre}</AlertTitle>
      {children && <AlertDescription>{children}</AlertDescription>}
      <AlertAction>
        <Button variant="ghost" size="icon-sm" aria-label="Fermer" onClick={() => setOuvert(false)}>
          <XIcon />
        </Button>
      </AlertAction>
    </Alert>
  )
}
