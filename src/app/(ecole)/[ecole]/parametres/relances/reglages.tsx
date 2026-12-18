"use client"

import * as React from "react"
import Link from "next/link"
import { AlarmClockIcon, ClockIcon, SmartphoneIcon } from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { AideChamp } from "@/components/produit/aide-champ"
import { ChampDate } from "@/components/produit/champs"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { PastilleRappel } from "@/components/produit/pastille-rappel"
import { CartesChoix, Interrupteur, Section } from "@/components/produit/parametres"
import { date as fmtDate, lireHeure } from "@/lib/format"
import { cn } from "@/lib/utils"
import { JOURS_SEMAINE, MOMENTS, libelleRappel, libellesEnDouble, nomRappel, type Moment, type ReglageRappel } from "@/secteur-ecole/rappels"
import { enregistrerPause, modifierRappel, reglerEcole } from "@/server/actions/parametres"
import type { EtatFormulaire } from "@/server/actions/types"

type Rappel = ReglageRappel & { id: string }
type Reglages = { mode: "manuel" | "automatique"; consentement: boolean; reessayer: boolean; prevenir: boolean; jours: number[] }

/** Applique un réglage tout de suite ; en cas d'échec, remet l'ancienne valeur et l'explique. */
function useImmediat() {
  return React.useCallback(async (appel: () => Promise<EtatFormulaire>, annuler: () => void) => {
    const r = await appel()
    if (!r.ok) {
      annuler()
      toast.add({ title: r.message ?? Object.values(r.erreurs ?? {})[0] ?? "L'enregistrement a échoué. Réessayez.", type: "error" })
    }
    return r
  }, [])
}

export function PageRelances({ slug, reglages, rappels, pause }: { slug: string; reglages: Reglages; rappels: Rappel[]; pause: { du: string; au: string } | null }) {
  return (
    <Page largeur="formulaire">
      <EnTetePage titre="Relances" sousTitre="Les rappels de l'école. Chaque frais choisit ceux qu'il envoie." icone={AlarmClockIcon} />
      <ModeEnvoi slug={slug} initial={reglages} />
      <Section titre="Rappels" description="5 rappels, réglés une fois ici, puis cochés pour chaque frais dans Relances. Coupez ceux dont vous n'avez pas besoin.">
        <TableRappels slug={slug} initial={rappels} />
      </Section>
      <JoursEnvoi slug={slug} initial={reglages.jours} />
      <Pause slug={slug} initial={pause} />
    </Page>
  )
}

// ------------------------------------------------------------------ Mode d'envoi
function ModeEnvoi({ slug, initial }: { slug: string; initial: Reglages }) {
  const appliquer = useImmediat()
  const [r, setR] = React.useState(initial)
  const [erreur, setErreur] = React.useState<string | null>(null)
  const changer = async <K extends keyof Reglages>(cle: K, v: Reglages[K], serveur: Parameters<typeof reglerEcole>[1]) => {
    const avant = r
    setR({ ...r, [cle]: v, ...(cle === "consentement" && v === false ? { mode: "manuel" as const } : {}) })
    setErreur(null)
    const res = await appliquer(() => reglerEcole(slug, serveur, v), () => setR(avant))
    if (res.erreurs?.consentement) setErreur(res.erreurs.consentement)
  }
  return (
    <Section titre="Mode d'envoi">
      <CartesChoix
        valeur={r.mode}
        onChange={(m) => {
          if (m === "automatique" && !r.consentement) return setErreur("Confirmez que les parents acceptent de recevoir vos messages.")
          changer("mode", m, "mode_envoi")
        }}
        options={[
          { valeur: "manuel", titre: "Manuel", description: "Vous envoyez depuis le WhatsApp de l'école, parent par parent" },
          { valeur: "automatique", titre: "Automatique", description: "Clovi envoie à l'heure prévue, au nom de l'école" },
        ]}
      />
      {r.mode === "manuel" ? (
        <div className="flex items-start gap-2.5 rounded-lg bg-muted px-3 py-2.5 text-sm">
          <SmartphoneIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <span>
            <span className="font-medium">Connectez le WhatsApp de l&apos;école sur cet ordinateur</span>
            <span className="text-muted-foreground"> (application WhatsApp ou WhatsApp Web), pour ne pas envoyer les relances depuis un numéro personnel.</span>
          </span>
        </div>
      ) : (
        <AideChamp>Les messages partent du numéro WhatsApp vérifié de Clovi et portent le nom et le contact de l&apos;école.</AideChamp>
      )}
      <Field orientation="horizontal" data-invalid={erreur ? true : undefined}>
        <Checkbox id="consentement" checked={r.consentement} aria-invalid={erreur ? true : undefined} onCheckedChange={(v) => changer("consentement", !!v, "consentement_parents")} />
        <FieldContent>
          <FieldLabel htmlFor="consentement">Les parents acceptent de recevoir les messages de l&apos;école sur WhatsApp</FieldLabel>
          {erreur ? <AideChamp erreur>{erreur}</AideChamp> : <AideChamp>Obligatoire pour l&apos;envoi automatique.</AideChamp>}
        </FieldContent>
      </Field>
      {r.mode === "automatique" && (
        <>
          <Interrupteur titre="Réessayer un envoi échoué" description="Une seule fois, 2 heures plus tard." valeur={r.reessayer} onChange={(v) => changer("reessayer", v, "reessayer_echec")} />
          <Interrupteur titre="Me prévenir des échecs" description="Dans les notifications et sur l'Accueil." valeur={r.prevenir} onChange={(v) => changer("prevenir", v, "prevenir_echecs")} />
        </>
      )}
    </Section>
  )
}

// ------------------------------------------------------------------ 5 rappels fixes
const COLONNES = "grid grid-cols-[minmax(0,1fr)_164px_104px_112px_36px] items-center gap-2.5"

function TableRappels({ slug, initial }: { slug: string; initial: Rappel[] }) {
  const appliquer = useImmediat()
  const [rappels, setRappels] = React.useState(initial)
  const [initialPrec, setInitialPrec] = React.useState(initial)
  if (initial !== initialPrec) {
    setInitialPrec(initial)
    setRappels(initial)
  }

  const maj = (id: string, patch: Partial<Rappel>, serveur: Parameters<typeof modifierRappel>[2]) => {
    const avant = rappels
    setRappels((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)))
    return appliquer(() => modifierRappel(slug, id, serveur), () => setRappels(avant))
  }
  const doubles = libellesEnDouble(rappels)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col rounded-xl border">
        <div className={cn(COLONNES, "border-b px-4 py-2 text-xs text-muted-foreground")}>
          <span>Rappel</span>
          <span>Moment</span>
          <span>Jours</span>
          <span>Heure</span>
          <span className="text-right">Actif</span>
        </div>
        {rappels.map((r) => (
          <LigneRappel key={r.id} slug={slug} r={r} maj={maj} />
        ))}
      </div>
      {doubles.length > 0 ? (
        <AideChamp erreur>Deux rappels actifs tombent le même jour ({doubles.join(", ")}). Le parent ne recevra qu&apos;un seul message ce jour-là.</AideChamp>
      ) : (
        <AideChamp>Le libellé (J-7, J0, J+7…) se met à jour partout dans Clovi, historique et rapports compris.</AideChamp>
      )}
    </div>
  )
}

function LigneRappel({ slug, r, maj }: { slug: string; r: Rappel; maj: (id: string, patch: Partial<Rappel>, serveur: Parameters<typeof modifierRappel>[2]) => Promise<EtatFormulaire> }) {
  const nom = nomRappel(r.ordre)
  const [jours, setJours] = React.useState(r.jours ? String(r.jours) : "")
  const [heure, setHeure] = React.useState(r.heure)
  const [erreurHeure, setErreurHeure] = React.useState(false)
  const [prec, setPrec] = React.useState({ jours: r.jours, heure: r.heure })
  if (prec.jours !== r.jours || prec.heure !== r.heure) {
    setPrec({ jours: r.jours, heure: r.heure })
    setJours(r.jours ? String(r.jours) : "")
    setHeure(r.heure)
  }
  const jourMeme = r.moment === "jour_meme"

  return (
    <div className={cn(COLONNES, "border-b px-4 py-3 last:border-0")}>
      <div className={cn("flex min-w-0 items-center gap-3", !r.actif && "opacity-50")}>
        <PastilleRappel libelle={libelleRappel(r)} actif={r.actif} />
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-medium">{nom}</span>
          <Link href={`/${slug}/parametres/modeles?rappel=${r.ordre}`} className="w-fit text-xs text-muted-foreground underline-offset-2 hover:text-primary hover:underline">
            Texte : version {r.version}
          </Link>
        </div>
      </div>
      <NativeSelect
        className="w-full"
        value={r.moment}
        aria-label={`Moment du ${nom}`}
        disabled={!r.actif}
        onChange={(e) => {
          const m = e.currentTarget.value as Moment
          const j = m === "jour_meme" ? null : (r.jours ?? 3)
          maj(r.id, { moment: m, jours: j }, { moment: m, jours: j })
        }}
      >
        {MOMENTS.map((m) => (
          <NativeSelectOption key={m.valeur} value={m.valeur}>
            {m.libelle}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <InputGroup data-disabled={!r.actif || jourMeme ? true : undefined}>
        <InputGroupInput
          type="number"
          min={1}
          max={60}
          inputMode="numeric"
          aria-label={`Nombre de jours du ${nom}`}
          className="tabular-nums"
          disabled={!r.actif || jourMeme}
          value={jourMeme ? "" : jours}
          placeholder={jourMeme ? "-" : ""}
          onChange={(e) => setJours(e.currentTarget.value)}
          onBlur={() => {
            const n = Math.min(60, Math.max(1, parseInt(jours) || 1))
            setJours(String(n))
            if (n !== r.jours) maj(r.id, { jours: n }, { jours: n })
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>jours</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup data-disabled={!r.actif ? true : undefined}>
        <InputGroupInput
          value={heure}
          maxLength={5}
          inputMode="numeric"
          aria-label={`Heure du ${nom}`}
          aria-invalid={erreurHeure ? true : undefined}
          className="tabular-nums"
          disabled={!r.actif}
          onChange={(e) => {
            setHeure(e.currentTarget.value)
            setErreurHeure(false)
          }}
          onBlur={() => {
            const h = lireHeure(heure)
            if (!h) {
              setErreurHeure(true)
              return
            }
            setHeure(h)
            if (h !== r.heure) maj(r.id, { heure: h }, { heure: h })
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        />
        <InputGroupAddon align="inline-end">
          <ClockIcon className="text-muted-foreground" />
        </InputGroupAddon>
      </InputGroup>
      <Switch className="justify-self-end" checked={r.actif} aria-label={(r.actif ? "Couper le " : "Activer le ") + nom} onCheckedChange={(v) => maj(r.id, { actif: !!v }, { actif: !!v })} />
    </div>
  )
}

// ------------------------------------------------------------------ Jours d'envoi
function JoursEnvoi({ slug, initial }: { slug: string; initial: number[] }) {
  const appliquer = useImmediat()
  const [jours, setJours] = React.useState(initial.map(String))
  return (
    <Section titre="Jours d'envoi" description="Les rappels qui tombent un autre jour partent le jour d'envoi suivant.">
      <ToggleGroup
        multiple
        variant="outline"
        value={jours}
        aria-label="Jours d'envoi"
        onValueChange={(v: string[]) => {
          if (!v.length) return toast.add({ title: "Choisissez au moins un jour.", type: "error" })
          const avant = jours
          setJours(v)
          appliquer(() => reglerEcole(slug, "jours_envoi", v.map(Number)), () => setJours(avant))
        }}
      >
        {JOURS_SEMAINE.map((j) => (
          <ToggleGroupItem key={j.n} value={String(j.n)}>
            {j.court}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Section>
  )
}

// ------------------------------------------------------------------ Pause des vacances
function Pause({ slug, initial }: { slug: string; initial: { du: string; au: string } | null }) {
  const appliquer = useImmediat()
  const [active, setActive] = React.useState(!!initial)
  const [du, setDu] = React.useState<string | null>(initial?.du ?? null)
  const [au, setAu] = React.useState<string | null>(initial?.au ?? null)
  const [erreurs, setErreurs] = React.useState<Record<string, string>>({})

  const enregistrer = async (a: boolean, d: string | null, f: string | null) => {
    if (a && (!d || !f)) return // on attend les deux dates
    const r = await enregistrerPause(slug, a, d, f)
    setErreurs(r.erreurs ?? {})
    if (!r.ok && !r.erreurs) toast.add({ title: r.message ?? "L'enregistrement a échoué.", type: "error" })
  }

  return (
    <Section titre="Pause des relances">
      <Interrupteur
        titre="Suspendre pendant les vacances"
        description={active && du && au ? `Aucun rappel du ${fmtDate(du)} au ${fmtDate(au)}.` : "Aucun rappel n'est préparé pendant la pause."}
        valeur={active}
        onChange={(v) => {
          setActive(v)
          appliquer(() => enregistrerPause(slug, v, du, au).then((r) => (v && (!du || !au) ? { ok: true } : r)), () => setActive(!v))
        }}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <ChampDate
          label="Du"
          valeur={du}
          disabled={!active}
          erreur={erreurs.du}
          onValeur={(d) => {
            setDu(d)
            if (d) enregistrer(active, d, au)
          }}
        />
        <ChampDate
          label="Au"
          valeur={au}
          disabled={!active}
          erreur={erreurs.au}
          onValeur={(d) => {
            setAu(d)
            if (d) enregistrer(active, du, d)
          }}
        />
      </div>
    </Section>
  )
}
