import { Coquille } from "@/components/produit/coquille"
import { BandeauLectureSeule } from "@/components/produit/bandeaux"
import { ecoleCourante, mesEcoles, urlImage } from "@/server/contexte"
import { aDroit, MODULES } from "@/secteur-ecole/modules"
import { SECTIONS_PARAMETRES } from "@/secteur-ecole/parametres"
import { jourHistorique, heure } from "@/lib/format"

export default async function LayoutEcole({ children, params }: { children: React.ReactNode; params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { supabase, profil, ecole, membre } = await ecoleCourante(slug)
  const ecoles = await mesEcoles()
  const base = `/${ecole.slug}`
  const admin = membre.role === "administrateur"

  const menu = MODULES.filter((m) => aDroit(membre, m.cle, "voir")).map((m) => ({
    cle: m.cle,
    libelle: m.libelle,
    href: `${base}/${m.chemin}`,
  }))
  const sections = SECTIONS_PARAMETRES.filter((s) => admin || s.cle === "profil").map((s) => ({
    cle: s.cle,
    libelle: s.libelle,
    href: `${base}/parametres/${s.cle}`,
  }))

  const { data: notifs } = await supabase.from("notifications").select("id, titre, lien, lue_le, cree_le").eq("ecole_id", ecole.id).order("cree_le", { ascending: false }).limit(20)
  const notifications = (notifs ?? []).map((n) => ({
    id: n.id,
    titre: n.titre,
    lien: n.lien,
    lue: !!n.lue_le,
    quand: `${jourHistorique(n.cree_le, ecole.fuseau)}, ${heure(n.cree_le, ecole.fuseau)}`,
  }))

  const prefixe = ecole.nom.match(/^(Groupe scolaire|Complexe scolaire)/i)?.[0]
  const sousTitre = [prefixe, ecole.ville].filter(Boolean).join(", ") || undefined
  return (
    <Coquille
      base={base}
      menu={menu}
      parametres={{
        href: `${base}/parametres`,
        sections,
        titre: ecole.nom,
        nomCourt: ecole.nom.replace(/^(Groupe scolaire|Complexe scolaire|École|Ecole)\s+/i, ""),
        sousTitre,
        logo: urlImage(ecole.logo_chemin),
      }}
      personne={{ nom: `${profil.prenom} ${profil.nom}`.trim() || profil.email, email: profil.email, photo: urlImage(profil.photo_chemin) }}
      plusieursEcoles={ecoles.length > 1}
      notifications={notifications}
      bandeau={ecole.statut === "lecture_seule" || ecole.statut === "suspendue" || ecole.statut === "fermee" ? <BandeauLectureSeule base={base} admin={admin} statut={ecole.statut} /> : null}
    >
      {children}
    </Coquille>
  )
}
