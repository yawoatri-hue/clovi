import type { Metadata } from "next"
import { DownloadIcon, GemIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BadgeStatut } from "@/components/produit/badge-statut"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { EtatVide } from "@/components/produit/etat-vide"
import { date, montant, nombre } from "@/lib/format"
import { cn } from "@/lib/utils"
import { contexteParametres } from "@/server/parametres"

export const metadata: Metadata = { title: "Abonnement" }

const mois = (iso: string) => new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`))
const tranche = (min: number, max: number | null) => (max == null ? `Plus de ${nombre(min - 1)} élèves` : min <= 1 ? `Jusqu'à ${nombre(max)} élèves` : `${nombre(min)} à ${nombre(max)} élèves`)

export default async function Abonnement({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, ecole } = await contexteParametres(slug, "abonnement")
  const { data: annee } = await supabase.from("annees_scolaires").select("id").eq("ecole_id", ecole.id).eq("statut", "ouverte").maybeSingle()
  const [{ data: abo }, { data: formules }, { data: factures }, { count: eleves }] = await Promise.all([
    supabase.from("abonnements").select("formule_id, prix_mensuel, fin_essai_le, prochaine_facture_le, acces_a_vie, acces_a_vie_le, acces_a_vie_montant").eq("ecole_id", ecole.id).maybeSingle(),
    supabase.from("formules").select("id, nom, eleves_min, eleves_max, prix_mensuel").eq("actif", true).order("ordre"),
    supabase.from("factures").select("id, numero, emise_le, periode_debut, libelle, montant, statut").eq("ecole_id", ecole.id).order("emise_le", { ascending: false }),
    annee
      ? supabase.from("inscriptions").select("id", { count: "exact", head: true }).eq("annee_id", annee.id).is("sorti_le", null)
      : Promise.resolve({ count: 0 }),
  ])
  const formule = formules?.find((f) => f.id === abo?.formule_id)
  const n = eleves ?? 0
  const resume = abo?.acces_a_vie
    ? `Accès à vie depuis le ${date(abo.acces_a_vie_le)}${abo.acces_a_vie_montant ? `, ${montant(abo.acces_a_vie_montant)} payés` : ", offert"}. Aucune facture à venir.`
    : ecole.statut === "essai" && abo?.fin_essai_le
      ? `Essai gratuit jusqu'au ${date(abo.fin_essai_le)}, puis formule ${formule?.nom ?? ""} : ${montant(abo.prix_mensuel)} par mois.`
      : abo?.prochaine_facture_le
        ? `Formule ${formule?.nom ?? ""}, prochaine facture le ${date(abo.prochaine_facture_le)} : ${montant(abo.prix_mensuel)}`
        : `Formule ${formule?.nom ?? ""}`

  return (
    <Page largeur="large">
      <EnTetePage titre="Abonnement" sousTitre="Mêmes fonctionnalités pour toutes les écoles. Le prix dépend du nombre d'élèves." icone={<GemIcon />} />
      <Card>
        <CardHeader>
          <CardTitle>
            {nombre(n)} élève{n > 1 ? "s" : ""} actif{n > 1 ? "s" : ""}
          </CardTitle>
          <CardDescription>{resume}</CardDescription>
          <CardAction>
            <BadgeStatut objet="ecole" valeur={abo?.acces_a_vie ? "a_vie" : ecole.statut} />
          </CardAction>
        </CardHeader>
        {!abo?.acces_a_vie && (
          <CardContent className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {(formules ?? []).map((f) => {
              const courante = f.id === abo?.formule_id
              return (
                <Card key={f.id} size="sm" className={cn("card-flat", courante && "ring-2 ring-primary")}>
                  <CardHeader>
                    {courante && (
                      <div>
                        <Badge>Votre formule</Badge>
                      </div>
                    )}
                    <CardTitle>{f.nom}</CardTitle>
                    <CardDescription>{tranche(f.eleves_min, f.eleves_max)}</CardDescription>
                    <div className="flex flex-col">
                      <span className="text-lg font-semibold whitespace-nowrap tabular-nums">{f.prix_mensuel == null ? "Sur devis" : nombre(f.prix_mensuel)}</span>
                      {f.prix_mensuel != null && <span className="text-xs text-muted-foreground">FCFA par mois</span>}
                    </div>
                  </CardHeader>
                </Card>
              )
            })}
          </CardContent>
        )}
      </Card>
      <Card className="gap-0 overflow-hidden pb-0">
        <CardHeader className="pb-4">
          <CardTitle>Factures</CardTitle>
          <CardDescription>Chaque facture se paie par son lien, en mobile money ou par carte.</CardDescription>
        </CardHeader>
        {factures?.length ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4">Date</TableHead>
                <TableHead className="px-4">N° facture</TableHead>
                <TableHead className="px-4">Période</TableHead>
                <TableHead className="px-4 text-right">Montant TTC (FCFA)</TableHead>
                <TableHead className="px-4 pl-8">Statut</TableHead>
                <TableHead className="px-4 text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {factures.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="px-4 tabular-nums">{date(f.emise_le)}</TableCell>
                  <TableCell className="px-4 tabular-nums">{f.numero}</TableCell>
                  <TableCell className="px-4 first-letter:uppercase">{f.periode_debut ? mois(f.periode_debut) : f.libelle}</TableCell>
                  <TableCell className="px-4 text-right tabular-nums">{nombre(f.montant)}</TableCell>
                  <TableCell className="px-4 pl-8">
                    <BadgeStatut objet="facture" valeur={f.statut} />
                  </TableCell>
                  <TableCell className="px-4 text-center">
                    <Button variant="outline" size="sm" disabled title="Le PDF des factures arrive avec la facturation.">
                      <DownloadIcon data-icon="inline-start" />
                      PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <EtatVide icone={GemIcon} titre="Aucune facture" description="La première facture arrive à la fin de l'essai." className="pb-6" />
        )}
      </Card>
    </Page>
  )
}
