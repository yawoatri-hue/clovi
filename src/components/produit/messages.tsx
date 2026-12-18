import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { decouperBalises, morceauxApercu } from "@/moteur/messages"

/** Texte Clovi en lecture seule : balises en pastilles grises au nom lisible, non grasses. */
export function TexteBalises({ texte, className }: { texte: string; className?: string }) {
  return (
    <div className={cn("text-[13px] leading-relaxed whitespace-pre-line", className)}>
      {decouperBalises(texte).map((p, k) =>
        p.balise ? (
          <span key={k} className="rounded bg-foreground/[0.07] px-1 py-px text-[12px] text-foreground">
            {p.balise}
          </span>
        ) : (
          <React.Fragment key={k}>{p.texte}</React.Fragment>
        )
      )}
    </div>
  )
}

/** Bulle WhatsApp de l'aperçu : montant et date en gras, lien bleu souligné non gras, heure en bas. */
export function BulleWhatsApp({ rendu, heure }: { rendu: string; heure: string }) {
  return (
    <div className="rounded-lg bg-card p-3 text-[13px] leading-relaxed whitespace-pre-line shadow-xs">
      {morceauxApercu(rendu).map((m, k) =>
        m.gras ? (
          <strong key={k} className="font-semibold">
            {m.texte}
          </strong>
        ) : m.lien ? (
          <span key={k} className="text-whatsapp-lien underline">
            {m.texte}
          </span>
        ) : (
          <React.Fragment key={k}>{m.texte}</React.Fragment>
        )
      )}
      <div className="mt-1 text-right text-[10px] text-muted-foreground">{heure}</div>
    </div>
  )
}

/** Carte radio d'une version de texte : contour indigo sur la version choisie. */
export function ChoixVersion({ numero, nom, texte, choisie, onChoisir, desactive }: { numero: number; nom: string; texte: string; choisie: boolean; onChoisir: () => void; desactive?: boolean }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={choisie}
      disabled={desactive}
      onClick={onChoisir}
      className={cn(
        "flex flex-col gap-2 rounded-xl border p-4 text-left transition-colors hover:bg-muted/50 disabled:pointer-events-none",
        choisie && "border-primary bg-primary/5 ring-1 ring-primary hover:bg-primary/5"
      )}
    >
      <span className="flex items-center gap-2 text-sm font-medium">
        <span className={cn("flex size-4 items-center justify-center rounded-full border", choisie && "border-primary bg-primary")}>
          {choisie && <span className="size-1.5 rounded-full bg-primary-foreground" />}
        </span>
        Version {numero}
        <span className="font-normal text-muted-foreground">{nom}</span>
        {choisie && <Badge className="ml-auto">Choisie</Badge>}
      </span>
      <TexteBalises texte={texte} className="text-muted-foreground" />
    </button>
  )
}
