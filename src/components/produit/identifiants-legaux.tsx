"use client"

import * as React from "react"
import { PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useFormulaire } from "@/components/produit/parametres"
import { LIMITES } from "@/lib/constantes"

export type Identifiant = { nom: string; numero: string }

/** Identifiants légaux en liste libre « nom + numéro » (RCCM, NIF, IFU, NCC, NINEA…), 6 au plus (§2.3). */
export function IdentifiantsLegaux({ name = "identifiants", initial, description }: { name?: string; initial: Identifiant[]; description: string }) {
  const { etat, marquer } = useFormulaire()
  const [lignes, setLignes] = React.useState<(Identifiant & { k: number })[]>(() => initial.map((l, k) => ({ ...l, k })))
  const prochaine = React.useRef(initial.length)
  const changer = (k: number, champ: keyof Identifiant, v: string) => setLignes((ls) => ls.map((l) => (l.k === k ? { ...l, [champ]: v } : l)))
  const e = etat.erreurs ?? {}
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Identifiants légaux <span className="text-sm font-normal text-muted-foreground">(facultatif)</span>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <input type="hidden" name={name} value={JSON.stringify(lignes.map(({ nom, numero }) => ({ nom, numero })))} />
        {lignes.length > 0 && (
          <div className="grid grid-cols-[180px_1fr_32px] gap-3 text-sm font-medium">
            <span>Nom</span>
            <span>Numéro</span>
            <span />
          </div>
        )}
        {lignes.map((l, i) => (
          <div key={l.k} className="flex flex-col gap-1">
            <div className="grid grid-cols-[180px_1fr_32px] items-center gap-3">
              <Input aria-label={`Nom de l'identifiant ${i + 1}`} placeholder="ex. RCCM" maxLength={LIMITES.identifiantNom} value={l.nom} aria-invalid={e[`identifiant.${i}`] && !l.nom ? true : undefined} onChange={(ev) => changer(l.k, "nom", ev.currentTarget.value)} />
              <Input aria-label={`Numéro de l'identifiant ${i + 1}`} placeholder="ex. TG-LOM 2019 B 01234" maxLength={LIMITES.identifiantNumero} className="tabular-nums" value={l.numero} aria-invalid={e[`identifiant.${i}`] && !l.numero ? true : undefined} onChange={(ev) => changer(l.k, "numero", ev.currentTarget.value)} />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Retirer l'identifiant ${i + 1}`}
                onClick={() => {
                  setLignes((ls) => ls.filter((x) => x.k !== l.k))
                  marquer()
                }}
              >
                <Trash2Icon />
              </Button>
            </div>
            {e[`identifiant.${i}`] && <FieldError>{e[`identifiant.${i}`]}</FieldError>}
          </div>
        ))}
        <div className="flex items-center justify-between gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={lignes.length >= LIMITES.identifiantsLegaux}
            onClick={() => {
              setLignes((ls) => [...ls, { nom: "", numero: "", k: prochaine.current++ }])
              marquer()
            }}
          >
            <PlusIcon data-icon="inline-start" />
            Ajouter un identifiant
          </Button>
          <span className="text-xs text-muted-foreground">Exemples selon le pays : RCCM, NIF, IFU, NCC, NINEA.</span>
        </div>
      </CardContent>
    </Card>
  )
}
