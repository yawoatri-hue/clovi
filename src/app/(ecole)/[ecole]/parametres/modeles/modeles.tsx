"use client"

import * as React from "react"
import { MessageSquareTextIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import { AideChamp } from "@/components/produit/aide-champ"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { BulleWhatsApp, ChoixVersion } from "@/components/produit/messages"
import { PastilleRappel } from "@/components/produit/pastille-rappel"
import { cn } from "@/lib/utils"
import { rendreMessage, type DonneesMessage } from "@/moteur/messages"
import { familleMoment, libelleRappel, nomRappel, phraseRappel, type ReglageRappel } from "@/secteur-ecole/rappels"
import { modifierRappel, reglerEcole } from "@/server/actions/parametres"

export type TexteClovi = { moment: "avant" | "jour_meme" | "apres" | "confirmation"; version: number; nom: string; texte: string }
type Rappel = ReglageRappel & { id: string }

/** Parent d'exemple de l'aperçu (les élèves arrivent au lot 2 ; ensuite, un vrai parent de l'école). */
function exemple(ecole: { nom: string; contact: string; compteMarchand: boolean }, r: Rappel | null): DonneesMessage {
  return {
    civilite: "M.",
    nomPayeur: "Mensah",
    beneficiaires: [
      { prenom: "Kossi", groupe: "CM2 A" },
      { prenom: "Ama", groupe: "CE2" },
    ],
    objets: ["la tranche 2 de scolarité"],
    montant: 292500,
    echeance: "15/12/2026",
    jours: r?.jours ?? null,
    lienPaiement: ecole.compteMarchand ? "clovi.online/p/8KQ2" : null,
    emetteur: ecole.nom,
    contactEmetteur: ecole.contact,
    numeroRecu: "REC-2026-0142",
    lienRecu: "clovi.online/r/Q7mT4",
    datePaiement: "15/12/2026",
  }
}

export function PageModeles({
  slug,
  choixInitial,
  rappels: rappelsInitiaux,
  textes,
  versionConfirmation,
  ecole,
}: {
  slug: string
  choixInitial: number
  rappels: Rappel[]
  textes: TexteClovi[]
  versionConfirmation: number
  ecole: { nom: string; contact: string; compteMarchand: boolean }
}) {
  const [choix, setChoix] = React.useState(choixInitial) // 1 à 5 : rappel ; 6 : confirmation
  const [rappels, setRappels] = React.useState(rappelsInitiaux)
  const [conf, setConf] = React.useState(versionConfirmation)
  const confirmation = choix === 6
  const r = confirmation ? null : (rappels.find((x) => x.ordre === choix) ?? null)
  const versions = textes.filter((t) => t.moment === (r ? r.moment : "confirmation"))
  const courante = r ? r.version : conf
  const texte = versions.find((v) => v.version === courante) ?? versions[0]

  const choisir = async (v: number) => {
    if (v === courante) return
    if (r) {
      const avant = rappels
      setRappels((rs) => rs.map((x) => (x.id === r.id ? { ...x, version: v } : x)))
      const res = await modifierRappel(slug, r.id, { version: v })
      if (!res.ok) {
        setRappels(avant)
        toast.add({ title: res.message ?? "L'enregistrement a échoué.", type: "error" })
      }
    } else {
      const avant = conf
      setConf(v)
      const res = await reglerEcole(slug, "version_confirmation", v)
      if (!res.ok) {
        setConf(avant)
        toast.add({ title: res.message ?? "L'enregistrement a échoué.", type: "error" })
      }
    }
  }

  const selectionner = (n: number) => {
    setChoix(n)
    window.history.replaceState(null, "", `?rappel=${n === 6 ? "confirmation" : n}`)
  }

  return (
    <Page largeur="large">
      <EnTetePage
        titre="Modèles de messages"
        sousTitre="Les textes sont écrits par Clovi. Vous choisissez seulement la version ; les informations de l'école et du parent sont ajoutées automatiquement."
        icone={MessageSquareTextIcon}
      />
      <div className="grid grid-cols-[250px_minmax(0,1fr)_330px] items-start gap-4">
        <Card size="sm" className="py-2">
          <CardContent className="flex flex-col gap-1 px-2" role="listbox" aria-label="Messages">
            {rappels.map((x) => (
              <Button
                key={x.id}
                variant="ghost"
                role="option"
                aria-selected={x.ordre === choix}
                onClick={() => selectionner(x.ordre)}
                className={cn("h-auto w-full items-center justify-between gap-2 rounded-lg py-2", x.ordre === choix && "bg-muted")}
              >
                <span className="flex min-w-0 flex-col items-start">
                  <span className={cn(!x.actif && "text-muted-foreground")}>{nomRappel(x.ordre)}</span>
                  <span className="text-xs font-normal text-muted-foreground">{x.actif ? `${familleMoment(x.moment)}, v${x.version}` : "Coupé"}</span>
                </span>
                <PastilleRappel libelle={libelleRappel(x)} actif={x.actif} />
              </Button>
            ))}
            <Separator className="my-1" />
            <Button
              variant="ghost"
              role="option"
              aria-selected={confirmation}
              onClick={() => selectionner(6)}
              className={cn("h-auto w-full flex-col items-start gap-0 rounded-lg py-2", confirmation && "bg-muted")}
            >
              <span>Confirmation</span>
              <span className="text-xs font-normal text-muted-foreground">Après chaque paiement, v{conf}</span>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {r ? (
                <>
                  {nomRappel(r.ordre)}
                  <PastilleRappel libelle={libelleRappel(r)} actif={r.actif} />
                  {!r.actif && <Badge variant="secondary">Coupé</Badge>}
                </>
              ) : (
                "Confirmation de paiement"
              )}
            </CardTitle>
            <CardDescription>
              {r
                ? `${phraseRappel(r)}, à ${r.heure}. Clovi utilise ses textes «\u00a0${familleMoment(r.moment).toLowerCase()}\u00a0». Choisissez la version.`
                : "Envoyée dès qu'un paiement est reçu, avec le reçu. Choisissez la version."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3" role="radiogroup" aria-label="Versions du texte">
            {versions.map((v) => (
              <ChoixVersion key={v.version} numero={v.version} nom={v.nom} texte={v.texte} choisie={v.version === courante} onChoisir={() => choisir(v.version)} />
            ))}
            <AideChamp>Les textes ne se modifient pas. Les éléments sur fond gris sont remplis automatiquement pour chaque parent.</AideChamp>
          </CardContent>
        </Card>

        <Card size="sm" className="sticky top-16 bg-foreground/[0.04]">
          <CardHeader>
            <CardDescription>Aperçu chez le parent</CardDescription>
          </CardHeader>
          <CardContent>{texte && <BulleWhatsApp rendu={rendreMessage(texte.texte, exemple(ecole, r))} heure={r ? r.heure : "10:42"} />}</CardContent>
        </Card>
      </div>
    </Page>
  )
}
