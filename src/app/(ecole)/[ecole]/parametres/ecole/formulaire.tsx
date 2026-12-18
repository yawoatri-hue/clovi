"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { SchoolIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Spinner } from "@/components/ui/spinner"
import { ChampTelephone, ChampTexte } from "@/components/produit/champs"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { IdentifiantsLegaux, type Identifiant } from "@/components/produit/identifiants-legaux"
import { ImageCliquable } from "@/components/produit/image-cliquable"
import { FormulaireSection, Section, useFormulaire } from "@/components/produit/parametres"
import { PAYS, paysDe } from "@/lib/constantes"
import { initiales } from "@/lib/format"
import { enregistrerEcole, fermerCompte } from "@/server/actions/parametres"

type Ecole = {
  nom: string
  pays: string
  ville: string
  adresse: string
  contactCivilite: string
  contactNom: string
  contactFonction: string
  contactTelephone: string
  identifiants: Identifiant[]
  logo: string | null
}

export function FormulaireEcole({ slug, ecoleId, indicatif, ecole }: { slug: string; ecoleId: string; indicatif: string; ecole: Ecole }) {
  return (
    <Page largeur="formulaire">
      <EnTetePage titre="École" sousTitre="Ces informations apparaissent sur les messages, la page de paiement et les reçus." icone={SchoolIcon} />
      <FormulaireSection action={enregistrerEcole} version={JSON.stringify(ecole)}>
        <input type="hidden" name="ecole" value={slug} />
        <Champs ecoleId={ecoleId} indicatif={indicatif} ecole={ecole} />
      </FormulaireSection>
      <ZoneDangereuse slug={slug} nom={ecole.nom} />
    </Page>
  )
}

function Champs({ ecoleId, indicatif, ecole }: { ecoleId: string; indicatif: string; ecole: Ecole }) {
  const { etat } = useFormulaire()
  const e = etat.erreurs ?? {}
  const [pays, setPays] = React.useState(ecole.pays)
  const ind = paysDe(pays)?.indicatif ?? indicatif
  return (
    <>
      <Section titre="Identité">
        <ImageCliquable cible="logo" ecoleId={ecoleId} carre url={ecole.logo} initiales={initiales(ecole.nom.replace(/^(Groupe|Complexe) scolaire\s+/i, ""))} ton="bg-warning/15 text-warning" libelle="Changer le logo" />
        <ChampTexte label="Nom de l'école" name="nom" defaultValue={ecole.nom} erreur={e.nom} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={e.pays ? true : undefined}>
            <FieldLabel htmlFor="pays">Pays</FieldLabel>
            <NativeSelect id="pays" name="pays" className="w-full" value={pays} onChange={(ev) => setPays(ev.currentTarget.value)}>
              {PAYS.map((p) => (
                <NativeSelectOption key={p.code} value={p.code}>
                  {p.nom}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            {e.pays && <FieldError>{e.pays}</FieldError>}
          </Field>
          <ChampTexte label="Devise" value="FCFA" disabled readOnly />
        </div>
        <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
          <ChampTexte label="Ville" name="ville" facultatif placeholder="ex. Lomé" defaultValue={ecole.ville} />
          <ChampTexte label="Adresse" name="adresse" facultatif placeholder="ex. Rue des Cocotiers, Bè" defaultValue={ecole.adresse} />
        </div>
      </Section>
      <Section titre="Contact affiché aux parents" description="Le parent voit ce nom et ce numéro dans chaque message pour vérifier avant de payer.">
        <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
          <Field>
            <FieldLabel htmlFor="civilite">Civilité</FieldLabel>
            <NativeSelect id="civilite" name="contactCivilite" className="w-full" defaultValue={ecole.contactCivilite}>
              <NativeSelectOption value="M.">M.</NativeSelectOption>
              <NativeSelectOption value="Mme">Mme</NativeSelectOption>
            </NativeSelect>
          </Field>
          <ChampTexte label="Nom" name="contactNom" placeholder="ex. Koffi Amouzou" defaultValue={ecole.contactNom} erreur={e.contactNom} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ChampTexte label="Fonction" name="contactFonction" placeholder="ex. Économe" defaultValue={ecole.contactFonction} erreur={e.contactFonction} />
          <ChampTelephone label="Téléphone" name="contactTelephone" indicatif={ind} placeholder="ex. 90 12 34 56" defaultValue={ecole.contactTelephone} erreur={e.contactTelephone} />
        </div>
      </Section>
      <IdentifiantsLegaux initial={ecole.identifiants} description="Ils s'affichent sur les reçus des parents et sur vos factures d'abonnement. Ajoutez ceux de votre pays." />
    </>
  )
}

function ZoneDangereuse({ slug, nom }: { slug: string; nom: string }) {
  const router = useRouter()
  const [ouvert, setOuvert] = React.useState(false)
  const [tape, setTape] = React.useState("")
  const [erreur, setErreur] = React.useState<string | null>(null)
  const [enCours, demarrer] = React.useTransition()
  return (
    <Card className="ring-destructive/40">
      <CardHeader>
        <CardTitle className="text-destructive">Zone dangereuse</CardTitle>
        <CardDescription>Fermer le compte arrête toutes les relances et supprime les données après 30 jours.</CardDescription>
        <CardAction>
          <Dialog
            open={ouvert}
            onOpenChange={(o) => {
              setOuvert(o)
              setTape("")
              setErreur(null)
            }}
          >
            <Button variant="destructive" onClick={() => setOuvert(true)}>
              Fermer le compte
            </Button>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Fermer le compte de l&apos;école ?</DialogTitle>
                <DialogDescription>Les relances s&apos;arrêtent tout de suite. Les données sont supprimées dans 30 jours ; l&apos;équipe Clovi peut annuler la fermeture pendant ce délai.</DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field data-invalid={erreur ? true : undefined}>
                  <FieldLabel htmlFor="nom-tape">Tapez « {nom} » pour confirmer</FieldLabel>
                  <Input id="nom-tape" value={tape} autoComplete="off" aria-invalid={erreur ? true : undefined} onChange={(ev) => setTape(ev.currentTarget.value)} />
                  {erreur && <FieldError>{erreur}</FieldError>}
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>Annuler</DialogClose>
                <Button
                  variant="destructive"
                  disabled={tape.trim() !== nom.trim() || enCours}
                  onClick={() =>
                    demarrer(async () => {
                      const r = await fermerCompte(slug, tape)
                      if (!r.ok) return setErreur(r.erreurs?.nomTape ?? r.message ?? "La fermeture a échoué.")
                      setOuvert(false)
                      router.refresh()
                    })
                  }
                >
                  {enCours && <Spinner data-icon="inline-start" />}
                  Fermer le compte
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardAction>
      </CardHeader>
    </Card>
  )
}
