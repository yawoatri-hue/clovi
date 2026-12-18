import "server-only"
import { cache } from "react"
import { notFound, redirect } from "next/navigation"

import { clientServeur } from "@/server/supabase"
import type { Module, Niveau } from "@/secteur-ecole/modules"

export type Profil = {
  id: string
  prenom: string
  nom: string
  email: string
  telephone: string | null
  photo_chemin: string | null
  ecole_courante_id: string | null
}

export type Ecole = {
  id: string
  nom: string
  slug: string
  logo_chemin: string | null
  pays: string
  indicatif: string
  fuseau: string
  ville: string | null
  statut: "essai" | "active" | "lecture_seule" | "suspendue" | "fermee"
}

export type Membre = {
  id: string
  role: "administrateur" | "membre"
  acces: Partial<Record<Module, Niveau>>
}

/** Personne connectée et son profil (redirige vers la connexion sinon). */
export const utilisateur = cache(async () => {
  const supabase = await clientServeur()
  const { data } = await supabase.auth.getUser()
  if (!data.user) redirect("/connexion")
  const { data: profil } = await supabase.from("profils").select("id, prenom, nom, email, telephone, photo_chemin, ecole_courante_id").eq("id", data.user.id).single()
  if (!profil) redirect("/connexion")
  return { supabase, user: data.user, profil: profil as Profil }
})

/** Écoles où la personne est membre active. */
export const mesEcoles = cache(async () => {
  const { supabase, user } = await utilisateur()
  const { data } = await supabase
    .from("membres")
    .select("ecole_id, role, ecoles(id, nom, slug, logo_chemin)")
    .eq("user_id", user.id)
    .eq("statut", "actif")
  return (data ?? []).map((m) => m.ecoles as unknown as { id: string; nom: string; slug: string; logo_chemin: string | null })
})

/** École courante (par le slug de l'adresse), avec le rôle et les accès de la personne. */
export const ecoleCourante = cache(async (slug: string) => {
  const { supabase, user, profil } = await utilisateur()
  const { data: ecole } = await supabase.from("ecoles").select("id, nom, slug, logo_chemin, pays, indicatif, fuseau, statut, ville").eq("slug", slug).maybeSingle()
  if (!ecole) notFound()
  const { data: membre } = await supabase
    .from("membres")
    .select("id, role, acces")
    .eq("ecole_id", ecole.id)
    .eq("user_id", user.id)
    .eq("statut", "actif")
    .maybeSingle()
  if (!membre) notFound()
  return { supabase, user, profil, ecole: ecole as Ecole, membre: membre as Membre }
})

/** URL publique d'une image de l'espace images-publiques. */
export function urlImage(chemin: string | null | undefined): string | null {
  if (!chemin) return null
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images-publiques/${chemin}`
}

/** Personne connectée ou null, sans redirection (pages publiques). */
export const utilisateurOuNull = cache(async () => {
  const supabase = await clientServeur()
  const { data } = await supabase.auth.getUser()
  return data.user
})
