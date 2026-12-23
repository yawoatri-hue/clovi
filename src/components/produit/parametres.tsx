"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"
import type { EtatFormulaire } from "@/server/actions/types"

/** Bloc d'une page de Paramètres : carte avec titre, phrase et champs. */
export function Section({
  titre,
  description,
  action,
  children,
  serre = false,
  className,
}: {
  titre: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  children?: React.ReactNode
  serre?: boolean
  className?: string
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{titre}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      {children && (
        <CardContent>
          <FieldGroup className={cn(serre && "gap-4")}>{children}</FieldGroup>
        </CardContent>
      )}
    </Card>
  )
}

// ------------------------------------------------------------------ Formulaire d'une section
type ContexteFormulaire = { etat: EtatFormulaire; modifie: boolean; marquer: () => void }
const Ctx = React.createContext<ContexteFormulaire>({ etat: {}, modifie: false, marquer: () => {} })

/** Erreurs et valeurs renvoyées par l'action serveur, pour les champs du formulaire. */
export function useFormulaire() {
  return React.useContext(Ctx)
}

/**
 * Formulaire d'une section de Paramètres : un seul bouton Enregistrer, en bas à droite (spec étape 3).
 * Suit les modifications et demande « Abandonner les modifications ? » avant de quitter la page.
 */
export function FormulaireSection({
  action,
  children,
  libelle = "Enregistrer",
  message = "Modifications enregistrées.",
  version = "",
  className,
}: {
  action: (etat: EtatFormulaire, fd: FormData) => Promise<EtatFormulaire>
  children: React.ReactNode
  libelle?: string
  message?: string
  /** Valeurs d'origine sérialisées : le formulaire repart d'elles quand elles changent après l'enregistrement. */
  version?: string
  className?: string
}) {
  const router = useRouter()
  const ref = React.useRef<HTMLFormElement>(null)
  const [modifie, setModifie] = React.useState(false)
  const [cle, setCle] = React.useState(0)
  const [etat, envoyer, enCours] = React.useActionState(async (prec: EtatFormulaire, fd: FormData) => {
    const r = await action(prec, fd)
    if (r.ok) {
      setModifie(false)
      setCle((c) => c + 1) // vide les champs de mot de passe et repart des valeurs enregistrées
      toast.add({ title: r.message ?? message, type: "success" })
      router.refresh()
    } else if (r.message && !r.erreurs) {
      toast.add({ title: r.message, type: "error" })
    }
    return r
  }, {})
  const marquer = React.useCallback(() => setModifie(true), [])

  return (
    <Ctx.Provider value={{ etat, modifie, marquer }}>
      <GardeModifications actif={modifie} />
      <form
        key={`${version}:${cle}`}
        ref={ref}
        action={envoyer}
        noValidate
        onInput={marquer}
        onChange={marquer}
        className={cn("flex flex-col gap-4", className)}
      >
        {children}
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={!modifie || enCours}
            onClick={() => {
              setModifie(false)
              setCle((c) => c + 1) // remet les valeurs d'origine
            }}
          >
            Annuler
          </Button>
          <Button type="submit" disabled={!modifie || enCours}>
            {enCours && <Spinner data-icon="inline-start" />}
            {libelle}
          </Button>
        </div>
      </form>
    </Ctx.Provider>
  )
}

/** Avant de quitter une page modifiée : fenêtre « Abandonner les modifications ? ». */
export function GardeModifications({ actif }: { actif: boolean }) {
  const router = useRouter()
  const [cible, setCible] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!actif) return
    const avantDepart = (e: BeforeUnloadEvent) => e.preventDefault()
    const clic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = (e.target as HTMLElement | null)?.closest("a[href]") as HTMLAnchorElement | null
      if (!a || a.target === "_blank") return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      e.preventDefault()
      e.stopPropagation()
      setCible(url.pathname + url.search)
    }
    window.addEventListener("beforeunload", avantDepart)
    document.addEventListener("click", clic, true)
    return () => {
      window.removeEventListener("beforeunload", avantDepart)
      document.removeEventListener("click", clic, true)
    }
  }, [actif])

  return (
    <AlertDialog open={cible !== null} onOpenChange={(o) => !o && setCible(null)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Abandonner les modifications ?</AlertDialogTitle>
          <AlertDialogDescription>Les changements non enregistrés seront perdus.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Continuer la saisie</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              const c = cible
              setCible(null)
              if (c) router.push(c)
            }}
          >
            Abandonner
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** Choix en cartes (ex. Manuel / Automatique) : sélection = contour indigo sur fond indigo très clair. */
export function CartesChoix<T extends string>({
  valeur,
  options,
  onChange,
  nom,
  desactive,
}: {
  valeur: T
  options: { valeur: T; titre: string; description: string }[]
  onChange?: (v: T) => void
  nom?: string
  desactive?: boolean
}) {
  return (
    <div role="radiogroup" className="grid grid-cols-2 gap-2">
      {nom && <input type="hidden" name={nom} value={valeur} />}
      {options.map((o) => {
        const choisi = o.valeur === valeur
        return (
          <button
            key={o.valeur}
            type="button"
            role="radio"
            aria-checked={choisi}
            disabled={desactive}
            onClick={() => onChange?.(o.valeur)}
            className={cn(
              "flex flex-col gap-0.5 rounded-lg border px-3 py-2.5 text-left transition-colors hover:bg-muted/50 disabled:pointer-events-none disabled:opacity-60",
              choisi && "border-primary bg-primary/5 ring-1 ring-primary hover:bg-primary/5"
            )}
          >
            <span className={cn("text-sm font-medium", choisi && "text-primary")}>{o.titre}</span>
            <span className="text-xs text-muted-foreground">{o.description}</span>
          </button>
        )
      })}
    </div>
  )
}

/** Interrupteur de réglage (titre + phrase à gauche, bouton à droite), appliqué tout de suite. */
export function Interrupteur({ titre, description, valeur, onChange, desactive }: { titre: string; description: string; valeur: boolean; onChange: (v: boolean) => void; desactive?: boolean }) {
  const id = React.useId()
  return (
    <Field orientation="horizontal" data-disabled={desactive ? true : undefined}>
      <FieldContent>
        <FieldLabel htmlFor={id}>
          <FieldTitle>{titre}</FieldTitle>
        </FieldLabel>
        <FieldDescription>{description}</FieldDescription>
      </FieldContent>
      <Switch id={id} checked={valeur} disabled={desactive} onCheckedChange={(v) => onChange(!!v)} />
    </Field>
  )
}

/** Applique un réglage tout de suite ; en cas d'échec, remet l'ancienne valeur et l'explique. */
export async function appliquer(appel: () => Promise<EtatFormulaire>, annuler: () => void) {
  const r = await appel()
  if (!r.ok) {
    annuler()
    toast.add({ title: r.message ?? Object.values(r.erreurs ?? {})[0] ?? "L'enregistrement a échoué. Réessayez.", type: "error" })
  }
  return r
}
