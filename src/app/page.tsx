import { redirect } from "next/navigation"

import { mesEcoles, utilisateur } from "@/server/contexte"

/** Racine : ouvre la dernière école, sinon la première ; sans école, propose d'en créer une. */
export default async function Racine() {
  const { profil } = await utilisateur()
  const ecoles = await mesEcoles()
  const courante = ecoles.find((e) => e.id === profil.ecole_courante_id) ?? ecoles[0]
  if (!courante) redirect("/inscription?etape=ecole")
  redirect(`/${courante.slug}/accueil`)
}
