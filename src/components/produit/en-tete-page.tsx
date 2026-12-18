"use client"

import * as React from "react"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

// Composant d'icône (pages client) ou élément déjà rendu (pages serveur : `icone={<GemIcon />}`)
type Icone = LucideIcon | React.ComponentType<React.SVGProps<SVGSVGElement>> | React.ReactElement

function RenduIcone({ icone: I }: { icone?: Icone }) {
  if (!I) return null
  if (React.isValidElement(I)) return I
  const C = I as React.ComponentType
  return <C />
}

/**
 * Barre compacte façon Shopify (spec §7.1) : le grand titre défile avec la page ; une fois passé,
 * une barre de 52 px (icône + titre en petit, trait dessous) apparaît collée en haut du panneau.
 */
export function BarreCompacte({ cible, titre, icone, actions }: { cible: React.RefObject<HTMLElement | null>; titre: string; icone?: Icone; actions?: React.ReactNode }) {
  const [visible, setVisible] = React.useState(false)
  React.useEffect(() => {
    const el = cible.current
    const racine = document.getElementById("panneau")
    if (!el || !racine) return
    const obs = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting && e.boundingClientRect.top < (e.rootBounds?.top ?? 0) + 1), {
      root: racine,
      threshold: 0,
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [cible])
  return (
    <div className="barre-compacte-ancre" aria-hidden={!visible}>
      <div className="barre-compacte" data-visible={visible}>
        <RenduIcone icone={icone} />
        <span className="truncate">{titre}</span>
        {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  )
}

/** En-tête d'une page : grand titre (+ phrase) qui défile, actions à droite, et sa barre compacte. */
export function EnTetePage({
  titre,
  sousTitre,
  icone,
  actions,
  className,
}: {
  titre: string
  sousTitre?: React.ReactNode
  icone?: Icone
  actions?: React.ReactNode
  className?: string
}) {
  const ref = React.useRef<HTMLHeadingElement>(null)
  return (
    <>
      <BarreCompacte cible={ref} titre={titre} icone={icone} />
      <div className={cn("flex flex-wrap items-end gap-3", className)}>
        <div className="flex min-w-60 flex-1 flex-col gap-1">
          <h1 ref={ref} className="text-2xl font-semibold tracking-tight">
            {titre}
          </h1>
          {sousTitre && <p className="text-sm text-muted-foreground">{sousTitre}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </>
  )
}

/** Contenu d'une page : largeur et marges communes. */
export function Page({ children, largeur = "large", className }: { children: React.ReactNode; largeur?: "formulaire" | "large" | "pleine"; className?: string }) {
  return (
    <main
      className={cn(
        "mx-auto flex w-full flex-col gap-4 p-8",
        largeur === "formulaire" && "max-w-[760px]",
        largeur === "large" && "max-w-[1120px]",
        largeur === "pleine" && "max-w-[1280px]",
        className
      )}
    >
      {children}
    </main>
  )
}
