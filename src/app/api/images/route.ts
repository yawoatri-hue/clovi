import { NextResponse, type NextRequest } from "next/server"

import { LIMITES, MSG_FORMAT, MSG_POIDS } from "@/lib/constantes"
import { urlImage } from "@/server/contexte"
import { traiterImage } from "@/server/images/traiter"
import { retirerImage, stockerImage } from "@/server/images/stocker"
import { clientServeur } from "@/server/supabase"

function erreur(message: string, statut = 400) {
  return NextResponse.json({ erreur: message }, { status: statut })
}

/** Cible de l'image : photo de la personne connectée, ou logo d'une école dont elle est administratrice. */
async function cible(req: NextRequest) {
  const supabase = await clientServeur()
  const { data } = await supabase.auth.getUser()
  if (!data.user) return null
  const quoi = req.nextUrl.searchParams.get("cible")
  if (quoi === "photo") return { supabase, user: data.user, quoi: "photo" as const, ecoleId: null, dossier: `profils/${data.user.id}` }
  if (quoi === "logo") {
    const ecoleId = req.nextUrl.searchParams.get("ecole") ?? ""
    const { data: ok } = await supabase.rpc("droit", { p_ecole: ecoleId, p_module: "parametres", p_niveau: "modifier" })
    if (!ok) return null
    return { supabase, user: data.user, quoi: "logo" as const, ecoleId, dossier: `ecoles/${ecoleId}` }
  }
  return null
}

async function ancienChemin(c: NonNullable<Awaited<ReturnType<typeof cible>>>) {
  if (c.quoi === "photo") return (await c.supabase.from("profils").select("photo_chemin").eq("id", c.user.id).single()).data?.photo_chemin ?? null
  return (await c.supabase.from("ecoles").select("logo_chemin").eq("id", c.ecoleId!).single()).data?.logo_chemin ?? null
}

async function enregistrer(c: NonNullable<Awaited<ReturnType<typeof cible>>>, chemin: string | null) {
  if (c.quoi === "photo") return c.supabase.from("profils").update({ photo_chemin: chemin }).eq("id", c.user.id)
  const r = await c.supabase.from("ecoles").update({ logo_chemin: chemin }).eq("id", c.ecoleId!)
  if (!r.error) await c.supabase.rpc("journaliser", { p_ecole: c.ecoleId, p_action: chemin ? "ecole.changer_logo" : "ecole.retirer_logo", p_objet_type: "ecole", p_objet_id: c.ecoleId })
  return r
}

export async function POST(req: NextRequest) {
  const c = await cible(req)
  if (!c) return erreur("Accès refusé.", 403)
  if (Number(req.headers.get("content-length") ?? 0) > LIMITES.imageOctets + 64 * 1024) return erreur(MSG_POIDS, 413)
  const fd = await req.formData().catch(() => null)
  const fichier = fd?.get("fichier")
  if (!(fichier instanceof File)) return erreur(MSG_FORMAT)
  if (fichier.size > LIMITES.imageOctets) return erreur(MSG_POIDS, 413)

  const r = await traiterImage(Buffer.from(await fichier.arrayBuffer()), c.quoi)
  if (!r.ok) return erreur(r.erreur)

  const chemin = `${c.dossier}/${r.nom}`
  const envoi = await stockerImage(chemin, r.webp)
  if (envoi.error) return erreur("L'envoi a échoué. Réessayez.", 500)

  const avant = await ancienChemin(c)
  const maj = await enregistrer(c, chemin)
  if (maj.error) {
    await retirerImage(chemin)
    return erreur("L'envoi a échoué. Réessayez.", 500)
  }
  await retirerImage(avant)
  return NextResponse.json({ chemin, url: urlImage(chemin) })
}

export async function DELETE(req: NextRequest) {
  const c = await cible(req)
  if (!c) return erreur("Accès refusé.", 403)
  const avant = await ancienChemin(c)
  const maj = await enregistrer(c, null)
  if (maj.error) return erreur("La suppression a échoué. Réessayez.", 500)
  await retirerImage(avant)
  return NextResponse.json({ ok: true })
}
