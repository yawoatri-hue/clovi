"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { fr } from "date-fns/locale"

import { Calendar } from "@/components/ui/calendar"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { AideChamp } from "@/components/produit/aide-champ"
import { date as fmtDate, lireDate, saisieMontant } from "@/lib/format"

type Base = {
  label?: string
  name?: string
  erreur?: string | null
  aide?: React.ReactNode
  facultatif?: boolean
  className?: string
}

function Libelle({ htmlFor, label, facultatif }: { htmlFor: string; label?: string; facultatif?: boolean }) {
  if (!label) return null
  return (
    <FieldLabel htmlFor={htmlFor}>
      {label}
      {facultatif && <span className="font-normal text-muted-foreground"> (facultatif)</span>}
    </FieldLabel>
  )
}

function Bas({ erreur, aide }: { erreur?: string | null; aide?: React.ReactNode }) {
  if (erreur) return <FieldError>{erreur}</FieldError>
  if (aide) return <AideChamp>{aide}</AideChamp>
  return null
}

/** Champ texte standard : libellé, champ blanc à contour, erreur rouge dessous. */
export function ChampTexte({ label, name, erreur, aide, facultatif, className, ...props }: Base & Omit<React.ComponentProps<typeof Input>, "name">) {
  const id = React.useId()
  return (
    <Field data-invalid={erreur ? true : undefined} data-disabled={props.disabled ? true : undefined} className={className}>
      <Libelle htmlFor={id} label={label} facultatif={facultatif} />
      <Input id={id} name={name} aria-invalid={erreur ? true : undefined} {...props} />
      <Bas erreur={erreur} aide={aide} />
    </Field>
  )
}

/** Montant en FCFA : espaces pendant la frappe, « FCFA » à droite. */
export function ChampMontant({
  label,
  name,
  erreur,
  aide,
  facultatif,
  className,
  valeur,
  onValeur,
  ...props
}: Base & { valeur?: string; onValeur?: (v: string) => void } & Omit<React.ComponentProps<typeof InputGroupInput>, "name" | "value" | "onChange">) {
  const id = React.useId()
  const [interne, setInterne] = React.useState(valeur ?? "")
  const v = valeur ?? interne
  return (
    <Field data-invalid={erreur ? true : undefined} className={className}>
      <Libelle htmlFor={id} label={label} facultatif={facultatif} />
      <InputGroup>
        <InputGroupInput
          id={id}
          name={name}
          inputMode="numeric"
          className="tabular-nums"
          aria-invalid={erreur ? true : undefined}
          value={v}
          onChange={(e) => {
            const s = saisieMontant(e.currentTarget.value)
            setInterne(s)
            onValeur?.(s)
          }}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>FCFA</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <Bas erreur={erreur} aide={aide} />
    </Field>
  )
}

/** Date : saisie JJ/MM/AAAA + icône calendrier. La valeur envoyée (name) est au format AAAA-MM-JJ. */
export function ChampDate({
  label,
  name,
  erreur,
  aide,
  facultatif,
  className,
  valeur,
  onValeur,
  disabled,
}: Base & { valeur?: string | null; onValeur?: (iso: string | null) => void; disabled?: boolean }) {
  const id = React.useId()
  const [texte, setTexte] = React.useState(valeur ? fmtDate(valeur) : "")
  const [ouvert, setOuvert] = React.useState(false)
  const [valeurPrec, setValeurPrec] = React.useState(valeur)
  if (valeur !== valeurPrec) {
    setValeurPrec(valeur)
    if ((lireDate(texte) ?? null) !== (valeur ?? null)) setTexte(valeur ? fmtDate(valeur) : "")
  }
  const iso = lireDate(texte)
  const choisie = iso ? new Date(`${iso}T12:00:00`) : undefined
  const changer = (t: string) => {
    setTexte(t)
    onValeur?.(lireDate(t))
  }
  return (
    <Field data-invalid={erreur ? true : undefined} data-disabled={disabled ? true : undefined} className={className}>
      <Libelle htmlFor={id} label={label} facultatif={facultatif} />
      <InputGroup>
        <InputGroupInput id={id} placeholder="JJ/MM/AAAA" inputMode="numeric" maxLength={10} className="tabular-nums" value={texte} disabled={disabled} aria-invalid={erreur ? true : undefined} onChange={(e) => changer(e.currentTarget.value)} />
        <InputGroupAddon align="inline-end">
          <Popover open={ouvert} onOpenChange={setOuvert}>
            <PopoverTrigger render={<InputGroupButton size="icon-xs" aria-label="Ouvrir le calendrier" disabled={disabled} />}>
              <CalendarIcon />
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                locale={fr}
                selected={choisie}
                defaultMonth={choisie}
                onSelect={(d) => {
                  if (!d) return
                  changer(fmtDate(d))
                  setOuvert(false)
                }}
              />
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
      {name && <input type="hidden" name={name} value={iso ?? ""} />}
      <Bas erreur={erreur} aide={aide} />
    </Field>
  )
}

/** Téléphone : saisi sans indicatif, celui du pays de l'école est affiché à gauche. */
export function ChampTelephone({
  label,
  name,
  erreur,
  aide,
  facultatif,
  className,
  indicatif,
  ...props
}: Base & { indicatif: string } & Omit<React.ComponentProps<typeof InputGroupInput>, "name">) {
  const id = React.useId()
  return (
    <Field data-invalid={erreur ? true : undefined} className={className}>
      <Libelle htmlFor={id} label={label} facultatif={facultatif} />
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText className="tabular-nums">{indicatif}</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput id={id} name={name} type="tel" inputMode="tel" className="tabular-nums" aria-invalid={erreur ? true : undefined} {...props} />
      </InputGroup>
      <Bas erreur={erreur} aide={aide} />
    </Field>
  )
}
