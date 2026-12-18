import type { Metadata } from "next"

import { MiseEnRoute } from "@/components/produit/mise-en-route"
import { ecoleCourante } from "@/server/contexte"
import { aDroit } from "@/secteur-ecole/modules"

export const metadata: Metadata = { title: "Accueil" }

export default async function Accueil({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, profil, ecole, membre } = await ecoleCourante(slug)
  const base = `/${ecole.slug}`
  const admin = membre.role === "administrateur"

  const [{ data: e }, { count: nbEleves }, { count: nbFrais }, { count: nbComptes }] = await Promise.all([
    supabase.from("ecoles").select("contact_nom, contact_telephone").eq("id", ecole.id).single(),
    supabase.from("eleves").select("id", { count: "exact", head: true }).eq("ecole_id", ecole.id),
    supabase.from("frais").select("id", { count: "exact", head: true }).eq("ecole_id", ecole.id),
    supabase.from("comptes_marchands").select("id", { count: "exact", head: true }).eq("ecole_id", ecole.id).neq("statut", "delie"),
  ])

  const etapes = [
    {
      titre: "Infos de l'école",
      description: "Nom, logo, contact affiché aux parents.",
      fait: !!e?.contact_nom && !!e?.contact_telephone,
      action: admin ? { libelle: "Compléter les infos", href: `${base}/parametres/ecole` } : undefined,
    },
    {
      titre: "Importer les élèves",
      description: "Fichier Excel ou CSV, colonnes reconnues automatiquement.",
      fait: (nbEleves ?? 0) > 0,
      action: aDroit(membre, "eleves", "modifier") ? { libelle: "Importer les élèves", href: `${base}/eleves` } : undefined,
    },
    {
      titre: "Créer les frais",
      description: "Scolarité, cantine, transport et leurs échéances.",
      fait: (nbFrais ?? 0) > 0,
      action: aDroit(membre, "frais", "modifier") ? { libelle: "Créer un frais", href: `${base}/frais` } : undefined,
    },
    {
      titre: "Activer le paiement",
      description: "Relier le compte marchand de l'école.",
      fait: (nbComptes ?? 0) > 0,
      action: admin ? { libelle: "Relier le compte", href: `${base}/parametres/paiement` } : undefined,
    },
  ]
  const reste = etapes.filter((x) => !x.fait).length

  return (
    <div className="flex w-full flex-col px-6 pb-10">
      <div className="mt-20 flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Bonjour {profil.prenom || "et bienvenue"} !</h1>
        <p className="text-base text-muted-foreground">
          {reste === 0
            ? "Tout est prêt pour les premières relances."
            : `Bienvenue. Encore ${reste} étape${reste > 1 ? "s" : ""} avant les premières relances.`}
        </p>
      </div>
      <div className="mt-10">
        <MiseEnRoute etapes={etapes} />
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Vos chiffres de recouvrement apparaîtront ici dès que vos élèves et vos frais seront en place.
      </p>
    </div>
  )
}
