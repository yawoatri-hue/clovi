"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckIcon, LandmarkIcon } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { AideChamp } from "@/components/produit/aide-champ"
import { ChampTexte } from "@/components/produit/champs"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { FormulaireSection, Interrupteur, Section, useFormulaire } from "@/components/produit/parametres"
import { date as fmtDate, numeroDocument } from "@/lib/format"
import { delierCompteMarchand, enregistrerNumeroRecu, relierCompteMarchand, reglerEcole } from "@/server/actions/parametres"
import type { EtatFormulaire } from "@/server/actions/types"

const AGREGATEURS = [
  { valeur: "cinetpay", libelle: "CinetPay" },
  { valeur: "paydunya", libelle: "PayDunya" },
  { valeur: "fedapay", libelle: "FedaPay" },
  { valeur: "kkiapay", libelle: "Kkiapay" },
]

const MODES = [
  { valeur: "mobile_money", titre: "Mobile money", description: "Par le lien de paiement envoyé au parent." },
  { valeur: "virement", titre: "Virement bancaire", description: "Saisi à la main avec sa référence." },
  { valeur: "especes", titre: "Espèces", description: "Encaissé à l'école, saisi à la main." },
  { valeur: "autre", titre: "Autre", description: "Tout autre moyen encaissé par l'école, saisi à la main." },
]

type Props = {
  slug: string
  fuseau: string
  compte: { agregateur: string; identifiant: string; relieLe: string | null } | null
  modes: string[]
  enfantParEnfant: boolean
  recu: { prefixe: string; prochain: number; annee: number }
}

export function PagePaiement({ slug, fuseau, compte, modes, enfantParEnfant, recu }: Props) {
  return (
    <Page largeur="formulaire">
      <EnTetePage titre="Paiement" sousTitre="L'argent va directement sur le compte marchand de l'école. Clovi ne touche jamais l'argent." icone={LandmarkIcon} />
      <CompteMarchand slug={slug} fuseau={fuseau} compte={compte} />
      <ModesAcceptes slug={slug} initial={modes} />
      <PageParent slug={slug} initial={enfantParEnfant} />
      <FormulaireSection action={enregistrerNumeroRecu} version={JSON.stringify(recu)}>
        <input type="hidden" name="ecole" value={slug} />
        <NumeroRecu recu={recu} />
      </FormulaireSection>
    </Page>
  )
}

function CompteMarchand({ slug, fuseau, compte }: { slug: string; fuseau: string; compte: Props["compte"] }) {
  const router = useRouter()
  const [agregateur, setAgregateur] = React.useState(compte?.agregateur ?? "cinetpay")
  const [delier, setDelier] = React.useState(false)
  const [enCours, demarrer] = React.useTransition()
  const [etat, envoyer, envoi] = React.useActionState(async (p: EtatFormulaire, fd: FormData) => {
    const r = await relierCompteMarchand(p, fd)
    if (r.ok) {
      toast.add({ title: r.message ?? "Compte marchand relié.", type: "success" })
      router.refresh()
    }
    return r
  }, {})
  const e = etat.erreurs ?? {}
  const nom = AGREGATEURS.find((a) => a.valeur === (compte?.agregateur ?? agregateur))?.libelle

  if (compte)
    return (
      <Section titre="Compte marchand">
        <Alert>
          <CheckIcon className="text-success" />
          <AlertTitle>Compte {nom} relié</AlertTitle>
          <AlertDescription>
            Identifiant marchand {compte.identifiant}
            {compte.relieLe ? `, relié le ${fmtDate(compte.relieLe, fuseau)}` : ""}.
          </AlertDescription>
          <AlertAction>
            <Button variant="outline" size="sm" onClick={() => setDelier(true)}>
              Délier
            </Button>
          </AlertAction>
        </Alert>
        <AideChamp>La clé API est gardée chiffrée et n&apos;est jamais réaffichée. Pour la changer, déliez puis reliez le compte.</AideChamp>
        <AlertDialog open={delier} onOpenChange={setDelier}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Délier le compte {nom} ?</AlertDialogTitle>
              <AlertDialogDescription>Les liens de paiement envoyés ne fonctionneront plus et les prochains messages partiront sans lien, jusqu&apos;à ce qu&apos;un compte soit relié.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                disabled={enCours}
                onClick={() =>
                  demarrer(async () => {
                    const r = await delierCompteMarchand(slug)
                    toast.add({ title: r.message ?? "Compte délié.", type: r.ok ? "success" : "error" })
                    setDelier(false)
                    router.refresh()
                  })
                }
              >
                {enCours && <Spinner data-icon="inline-start" />}
                Délier
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Section>
    )

  return (
    <Section titre="Compte marchand" description="Sans compte relié, les messages partent sans lien de paiement.">
      <form action={envoyer} noValidate className="flex flex-col gap-6">
        <input type="hidden" name="ecole" value={slug} />
        <input type="hidden" name="agregateur" value={agregateur} />
        <Field data-invalid={e.agregateur ? true : undefined}>
          <FieldLabel>Agrégateur</FieldLabel>
          <ToggleGroup value={[agregateur]} onValueChange={(v: string[]) => v[0] && setAgregateur(v[0])} variant="outline" aria-label="Agrégateur">
            {AGREGATEURS.map((a) => (
              <ToggleGroupItem key={a.valeur} value={a.valeur}>
                {a.libelle}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {e.agregateur && <FieldError>{e.agregateur}</FieldError>}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <ChampTexte label="Clé API" name="cle" type="password" autoComplete="off" placeholder="Collez la clé de votre compte" erreur={e.cle} />
          <ChampTexte label="Identifiant du site" name="site" autoComplete="off" placeholder="ex. 5864221" erreur={e.site} />
        </div>
        {etat.message && !etat.ok && <FieldError>{etat.message}</FieldError>}
        <div className="flex justify-end">
          <Button type="submit" disabled={envoi}>
            {envoi && <Spinner data-icon="inline-start" />}
            Relier le compte
          </Button>
        </div>
      </form>
    </Section>
  )
}

function ModesAcceptes({ slug, initial }: { slug: string; initial: string[] }) {
  const [modes, setModes] = React.useState(initial)
  const changer = async (mode: string, actif: boolean) => {
    const avant = modes
    const apres = actif ? [...modes, mode] : modes.filter((m) => m !== mode)
    if (!apres.length) return toast.add({ title: "Gardez au moins un mode de paiement.", type: "error" })
    setModes(apres)
    const r = await reglerEcole(slug, "modes_acceptes", apres)
    if (!r.ok) {
      setModes(avant)
      toast.add({ title: r.message ?? Object.values(r.erreurs ?? {})[0] ?? "L'enregistrement a échoué.", type: "error" })
    }
  }
  return (
    <Section titre="Modes de paiement acceptés" serre>
      {MODES.map((m) => (
        <Interrupteur key={m.valeur} titre={m.titre} description={m.description} valeur={modes.includes(m.valeur)} onChange={(v) => changer(m.valeur, v)} />
      ))}
    </Section>
  )
}

function PageParent({ slug, initial }: { slug: string; initial: boolean }) {
  const [v, setV] = React.useState(initial)
  return (
    <Section titre="Page de paiement du parent" serre>
      <Interrupteur
        titre="Payer enfant par enfant"
        description="Le parent peut décocher un enfant ou une échéance. Désactivé : il paie tout le montant dû."
        valeur={v}
        onChange={async (x) => {
          setV(x)
          const r = await reglerEcole(slug, "payer_enfant_par_enfant", x)
          if (!r.ok) {
            setV(!x)
            toast.add({ title: r.message ?? "L'enregistrement a échoué.", type: "error" })
          }
        }}
      />
    </Section>
  )
}

function NumeroRecu({ recu }: { recu: Props["recu"] }) {
  const { etat } = useFormulaire()
  const e = etat.erreurs ?? {}
  const [prefixe, setPrefixe] = React.useState(recu.prefixe)
  const [prochain, setProchain] = React.useState(String(recu.prochain))
  const n = Number(prochain) || recu.prochain
  return (
    <Section titre="Numéro de reçu">
      <div className="grid gap-4 sm:grid-cols-2">
        <ChampTexte label="Préfixe" name="prefixe" maxLength={8} value={prefixe} onChange={(ev) => setPrefixe(ev.currentTarget.value.toUpperCase())} erreur={e.prefixe} />
        <ChampTexte label="Prochain numéro" name="prochain" inputMode="numeric" className="tabular-nums" value={prochain} onChange={(ev) => setProchain(ev.currentTarget.value.replace(/\D/g, ""))} erreur={e.prochain} />
      </div>
      <AideChamp>Prochain reçu : {numeroDocument(prefixe.replace(/-+$/, "") || "REC", recu.annee, n)}. Le compteur repart à 0001 à chaque année scolaire.</AideChamp>
    </Section>
  )
}
