"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, CalendarRangeIcon, PencilIcon, PlusIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { AideChamp } from "@/components/produit/aide-champ"
import { ChampDate, ChampTexte } from "@/components/produit/champs"
import { EtatVide } from "@/components/produit/etat-vide"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { FormulaireSection, Interrupteur, Section, useFormulaire } from "@/components/produit/parametres"
import { cn } from "@/lib/utils"
import { deplacerClasse, enregistrerAnnee, enregistrerClasse, renommerCycle, supprimerClasse } from "@/server/actions/parametres"

export type Cycle = { id: string; nom: string; couleur: "cycle-1" | "cycle-2" | "cycle-3" | "cycle-4"; ordre: number }
export type Classe = { id: string; nom: string; niveau: string; cycleId: string; ordre: number; suivanteId: string | null }
type Annee = { id: string; nom: string; debut: string; fin: string } | null

/** Couleur de chaque cycle (variables du thème --cycle-1 à --cycle-4). */
export const COULEURS_CYCLE: Record<Cycle["couleur"], { point: string; pastille: string }> = {
  "cycle-1": { point: "bg-cycle-1", pastille: "bg-cycle-1/12 text-cycle-1" },
  "cycle-2": { point: "bg-cycle-2", pastille: "bg-cycle-2/10 text-cycle-2" },
  "cycle-3": { point: "bg-cycle-3", pastille: "bg-cycle-3/12 text-cycle-3" },
  "cycle-4": { point: "bg-cycle-4", pastille: "bg-cycle-4/10 text-cycle-4" },
}

export function PageAnnee({ slug, annee, cycles, classes }: { slug: string; annee: Annee; cycles: Cycle[]; classes: Classe[] }) {
  const [classe, setClasse] = React.useState<Classe | "nouvelle" | null>(null)
  const [cycle, setCycle] = React.useState<Cycle | null>(null)
  return (
    <Page largeur="formulaire">
      <EnTetePage titre="Année scolaire" sousTitre="L'année en cours, ses classes et ce qui passe d'une année à l'autre." icone={CalendarRangeIcon} />
      {annee ? (
        <FormulaireSection action={enregistrerAnnee} version={JSON.stringify(annee)}>
          <input type="hidden" name="ecole" value={slug} />
          <input type="hidden" name="annee" value={annee.id} />
          <ChampsAnnee annee={annee} />
        </FormulaireSection>
      ) : (
        <EtatVide icone={CalendarRangeIcon} titre="Aucune année ouverte" description="L'équipe Clovi peut ouvrir l'année depuis l'administration." />
      )}
      {annee && (
        <Section
          titre="Classes"
          description="Chaque classe appartient à un cycle, repéré par sa couleur. Cliquez sur une classe pour la modifier."
          action={
            <Button variant="outline" size="sm" onClick={() => setClasse("nouvelle")}>
              <PlusIcon data-icon="inline-start" />
              Ajouter une classe
            </Button>
          }
          serre
        >
          {cycles.map((cy) => {
            const liste = classes.filter((c) => c.cycleId === cy.id)
            const couleur = COULEURS_CYCLE[cy.couleur]
            return (
              <div key={cy.id} className="grid grid-cols-[160px_minmax(0,1fr)] items-center gap-3">
                <button type="button" className="group flex items-center gap-2 text-left text-sm font-medium" onClick={() => setCycle(cy)} aria-label={`Renommer le cycle ${cy.nom}`}>
                  <span className={cn("size-2.5 shrink-0 rounded-full", couleur.point)} />
                  <span className="truncate">{cy.nom}</span>
                  <span className="font-normal text-muted-foreground">{liste.length}</span>
                  <PencilIcon className="size-3 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
                </button>
                <div className="flex flex-wrap gap-1.5">
                  {liste.length === 0 && <span className="text-sm text-muted-foreground">Aucune classe</span>}
                  {liste.map((c) => (
                    <Badge
                      key={c.id}
                      variant="outline"
                      render={<button type="button" onClick={() => setClasse(c)} />}
                      className={cn("h-7 cursor-pointer border-transparent px-3 text-sm hover:opacity-80", couleur.pastille)}
                    >
                      {c.nom}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          })}
        </Section>
      )}
      <Section titre="Passage à l'année suivante">
        <Interrupteur titre="Reporter les impayés" description="Les restes dus passent sur l'année suivante, après votre confirmation élève par élève." valeur={true} onChange={() => {}} desactive />
        <div className="flex flex-col gap-1.5">
          <div>
            <Button variant="outline" disabled>
              Préparer l&apos;année suivante
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
          <AideChamp>Disponible en fin d&apos;année, une fois les élèves et les frais en place.</AideChamp>
        </div>
      </Section>
      {annee && classe && <FenetreClasse key={classe === "nouvelle" ? "n" : classe.id} slug={slug} anneeId={annee.id} classe={classe} cycles={cycles} classes={classes} fermer={() => setClasse(null)} />}
      {cycle && <FenetreCycle key={cycle.id} slug={slug} cycle={cycle} fermer={() => setCycle(null)} />}
    </Page>
  )
}

function ChampsAnnee({ annee }: { annee: NonNullable<Annee> }) {
  const { etat, marquer } = useFormulaire()
  const e = etat.erreurs ?? {}
  return (
    <Section titre="Année en cours">
      <div className="grid gap-4 sm:grid-cols-3">
        <ChampTexte label="Nom" name="nom" placeholder="ex. 2026-2027" defaultValue={annee.nom} erreur={e.nom} />
        <ChampDate label="Début" name="debut" valeur={annee.debut} onValeur={marquer} erreur={e.debut} />
        <ChampDate label="Fin" name="fin" valeur={annee.fin} onValeur={marquer} erreur={e.fin} />
      </div>
    </Section>
  )
}

function FenetreClasse({ slug, anneeId, classe, cycles, classes, fermer }: { slug: string; anneeId: string; classe: Classe | "nouvelle"; cycles: Cycle[]; classes: Classe[]; fermer: () => void }) {
  const router = useRouter()
  const nouvelle = classe === "nouvelle"
  const c = nouvelle ? null : classe
  const [nom, setNom] = React.useState(c?.nom ?? "")
  const [niveau, setNiveau] = React.useState(c?.niveau ?? "")
  const [cycleId, setCycleId] = React.useState(c?.cycleId ?? cycles[0]?.id ?? "")
  const [suivanteId, setSuivanteId] = React.useState(c?.suivanteId ?? "")
  const [erreurs, setErreurs] = React.useState<Record<string, string>>({})
  const [enCours, demarrer] = React.useTransition()
  const agir = (fn: () => Promise<{ ok?: boolean; message?: string; erreurs?: Record<string, string> }>, fermerApres = true) =>
    demarrer(async () => {
      const r = await fn()
      if (r.erreurs) return setErreurs(r.erreurs)
      if (r.message) toast.add({ title: r.message, type: r.ok ? "success" : "error" })
      if (r.ok) {
        if (fermerApres) fermer()
        router.refresh()
      }
    })
  const memeCycle = c ? classes.filter((x) => x.cycleId === c.cycleId) : []
  const rang = c ? memeCycle.findIndex((x) => x.id === c.id) : -1

  return (
    <Dialog open onOpenChange={(o) => !o && fermer()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{nouvelle ? "Ajouter une classe" : `Modifier ${c!.nom}`}</DialogTitle>
          <DialogDescription>Le niveau sert aux tarifs « Par niveau » (ex. CM1 pour CM1 A et CM1 B).</DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <ChampTexte label="Nom" placeholder="ex. CM1 A" value={nom} onChange={(e) => setNom(e.currentTarget.value)} erreur={erreurs.nom} autoFocus />
            <ChampTexte label="Niveau" placeholder={nom.split(/\s+/)[0] || "ex. CM1"} value={niveau} onChange={(e) => setNiveau(e.currentTarget.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={erreurs.cycle ? true : undefined}>
              <FieldLabel htmlFor="cycle">Cycle</FieldLabel>
              <NativeSelect id="cycle" className="w-full" value={cycleId} onChange={(e) => setCycleId(e.currentTarget.value)}>
                {cycles.map((cy) => (
                  <NativeSelectOption key={cy.id} value={cy.id}>
                    {cy.nom}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              {erreurs.cycle && <FieldError>{erreurs.cycle}</FieldError>}
            </Field>
            <Field>
              <FieldLabel htmlFor="suivante">Classe suivante</FieldLabel>
              <NativeSelect id="suivante" className="w-full" value={suivanteId} onChange={(e) => setSuivanteId(e.currentTarget.value)}>
                <NativeSelectOption value="">Aucune (dernière classe)</NativeSelectOption>
                {classes
                  .filter((x) => x.id !== c?.id)
                  .map((x) => (
                    <NativeSelectOption key={x.id} value={x.id}>
                      {x.nom}
                    </NativeSelectOption>
                  ))}
              </NativeSelect>
            </Field>
          </div>
          {c && memeCycle.length > 1 && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Ordre dans le cycle</span>
              <Button type="button" variant="outline" size="icon-sm" aria-label="Monter" disabled={rang <= 0 || enCours} onClick={() => agir(() => deplacerClasse(slug, c.id, -1), false)}>
                <ArrowUpIcon />
              </Button>
              <Button type="button" variant="outline" size="icon-sm" aria-label="Descendre" disabled={rang >= memeCycle.length - 1 || enCours} onClick={() => agir(() => deplacerClasse(slug, c.id, 1), false)}>
                <ArrowDownIcon />
              </Button>
            </div>
          )}
        </FieldGroup>
        <DialogFooter className="sm:justify-between">
          {c ? (
            <Button variant="ghost" className="text-destructive" disabled={enCours} onClick={() => agir(() => supprimerClasse(slug, c.id))}>
              Supprimer la classe
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <DialogClose render={<Button variant="outline" />}>Annuler</DialogClose>
            <Button disabled={enCours} onClick={() => agir(() => enregistrerClasse(slug, { id: c?.id, nom, niveau, cycleId, anneeId, suivanteId: suivanteId || null }))}>
              {enCours && <Spinner data-icon="inline-start" />}
              {nouvelle ? "Ajouter" : "Enregistrer"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function FenetreCycle({ slug, cycle, fermer }: { slug: string; cycle: Cycle; fermer: () => void }) {
  const router = useRouter()
  const [nom, setNom] = React.useState(cycle.nom)
  const [erreur, setErreur] = React.useState<string | null>(null)
  const [enCours, demarrer] = React.useTransition()
  return (
    <Dialog open onOpenChange={(o) => !o && fermer()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Renommer le cycle</DialogTitle>
        </DialogHeader>
        <ChampTexte label="Nom du cycle" value={nom} onChange={(e) => setNom(e.currentTarget.value)} erreur={erreur} autoFocus />
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Annuler</DialogClose>
          <Button
            disabled={enCours}
            onClick={() =>
              demarrer(async () => {
                const r = await renommerCycle(slug, cycle.id, nom)
                if (!r.ok) return setErreur(r.erreurs?.nom ?? r.message ?? "L'enregistrement a échoué.")
                fermer()
                router.refresh()
              })
            }
          >
            {enCours && <Spinner data-icon="inline-start" />}
            Enregistrer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
