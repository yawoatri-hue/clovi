import { cn } from "@/lib/utils"

/** Monogramme « C » avec un point (pièce), sur carré indigo arrondi ; nom « Clovi » à côté. */
export function Logo({ icone = false, inverse = false, className }: { icone?: boolean; inverse?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", !icone && "px-2 py-1.5", className)}>
      <svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true" className={cn("shrink-0", inverse ? "text-primary-foreground" : "text-primary")}>
        <rect width="40" height="40" rx="11" fill="currentColor" />
        <path d="M26.4 13.6A9 9 0 1 0 26.4 26.4" className={inverse ? "stroke-primary" : "stroke-primary-foreground"} strokeWidth="3.8" fill="none" strokeLinecap="round" />
        <circle cx="27.6" cy="20" r="2.6" className={inverse ? "fill-primary" : "fill-chart-2"} />
      </svg>
      {!icone && <span className={cn("text-base font-semibold tracking-tight", inverse && "text-primary-foreground")}>Clovi</span>}
    </span>
  )
}
