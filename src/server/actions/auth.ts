"use server"

import { empreinte } from "@/server/jetons"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { z } from "zod"

import { PAYS } from "@/lib/constantes"
import { clientAdmin, clientServeur } from "@/server/supabase"

export type EtatFormulaire = { erreurs?: Record<string, string>; message?: string; ok?: boolean; valeurs?: Record<string, string> }

const OBL = "Obligatoire."
const MDP = "8 caractères minimum."

async function origine() {
  const h = await headers()
  const hote = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000"
  const proto = h.get("x-forwarded-proto") ?? (hote.startsWith("localhost") || hote.startsWith("127.") ? "http" : "https")
  return `${proto}://${hote}`
}

function lire(fd: FormData, ...cles: string[]) {
  return Object.fromEntries(cles.map((c) => [c, String(fd.get(c) ?? "").trim()]))
}

function suiteSure(suite: string | null | undefined) {
  return suite && suite.startsWith("/") && !suite.startsWith("//") ? suite : "/"
}

// ---------------------------------------------------------------- Connexion [1.2]
export async function seConnecter(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "email", "motDePasse", "suite")
  const erreurs: Record<string, string> = {}
  if (!v.email) erreurs.email = OBL
  if (!v.motDePasse) erreurs.motDePasse = OBL
  if (Object.keys(erreurs).length) return { erreurs, valeurs: { email: v.email } }
  const supabase = await clientServeur()
  const { error } = await supabase.auth.signInWithPassword({ email: v.email, password: v.motDePasse })
  if (error) return { message: "E-mail ou mot de passe incorrect.", valeurs: { email: v.email } }
  redirect(suiteSure(v.suite))
}

// ---------------------------------------------------------------- Créer un compte école (modèle [1.2])
const schemaInscription = z.object({
  ecole: z.string().min(1, OBL).max(120),
  pays: z.enum(PAYS.map((p) => p.code) as [string, ...string[]], { message: OBL }),
  prenom: z.string().min(1, OBL).max(60),
  nom: z.string().min(1, OBL).max(60),
  email: z.email({ message: "E-mail invalide." }),
  motDePasse: z.string().min(8, MDP),
})

export async function creerCompteEcole(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "ecole", "pays", "prenom", "nom", "email", "motDePasse")
  const valeurs = { ...v, motDePasse: "" }
  const supabase = await clientServeur()
  const { data: session } = await supabase.auth.getUser()
  const schema = session.user ? schemaInscription.pick({ ecole: true, pays: true }) : schemaInscription
  const r = schema.safeParse(v)
  if (!r.success) {
    const erreurs: Record<string, string> = {}
    for (const i of r.error.issues) erreurs[String(i.path[0])] ??= v[String(i.path[0])] ? i.message : OBL
    return { erreurs, valeurs }
  }
  if (!session.user) {
    const d = r.data as z.infer<typeof schemaInscription>
    const { error } = await supabase.auth.signUp({
      email: d.email,
      password: d.motDePasse,
      options: { data: { prenom: d.prenom, nom: d.nom }, emailRedirectTo: `${await origine()}/auth/confirmer` },
    })
    if (error) {
      if (/already|registered|exists/i.test(error.message)) return { erreurs: { email: "Un compte existe déjà avec cet e-mail. Connectez-vous." }, valeurs }
      if (/password/i.test(error.message)) return { erreurs: { motDePasse: "Mot de passe trop simple ou déjà divulgué. Choisissez-en un autre." }, valeurs }
      return { message: "La création du compte a échoué. Réessayez.", valeurs }
    }
  }
  const { data, error } = await supabase.rpc("creer_ecole", { p_nom: r.data.ecole, p_pays: r.data.pays })
  if (error || !data?.[0]) return { message: "La création de l'école a échoué. Réessayez.", valeurs }
  redirect(`/${data[0].slug}/accueil`)
}

// ---------------------------------------------------------------- Mot de passe oublié (lien valable 1 h)
export async function demanderReinitialisation(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "email")
  if (!v.email) return { erreurs: { email: OBL } }
  if (!z.email().safeParse(v.email).success) return { erreurs: { email: "E-mail invalide." }, valeurs: v }
  const supabase = await clientServeur()
  await supabase.auth.resetPasswordForEmail(v.email, { redirectTo: `${await origine()}/auth/confirmer?suite=/reinitialiser` })
  // Même réponse que le compte existe ou non (on ne révèle pas les adresses inscrites)
  return { ok: true, valeurs: v }
}

// ---------------------------------------------------------------- Nouveau mot de passe (modèle [1.2])
export async function changerMotDePasse(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "motDePasse", "confirmation")
  if (v.motDePasse.length < 8) return { erreurs: { motDePasse: v.motDePasse ? MDP : OBL } }
  if (v.confirmation !== v.motDePasse) return { erreurs: { confirmation: "Les deux mots de passe ne correspondent pas." } }
  const supabase = await clientServeur()
  const { data } = await supabase.auth.getUser()
  if (!data.user) return { message: "Le lien a expiré. Demandez un nouveau lien." }
  const { error } = await supabase.auth.updateUser({ password: v.motDePasse })
  if (error) return { erreurs: { motDePasse: "Mot de passe trop simple ou déjà divulgué. Choisissez-en un autre." } }
  redirect("/")
}

// ---------------------------------------------------------------- Accepter une invitation [1.3]
export async function accepterInvitation(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "jeton", "nomComplet", "motDePasse")
  const hash = empreinte(v.jeton)
  const anonyme = await clientServeur()
  const { data: inv } = await anonyme.rpc("lire_invitation", { p_jeton_hash: hash })
  const invitation = inv?.[0]
  if (!invitation || !invitation.valide) return { message: "Cette invitation n'est plus valable. Demandez-en une nouvelle à l'administrateur." }

  const erreurs: Record<string, string> = {}
  if (!invitation.compte_existe && !v.nomComplet) erreurs.nomComplet = OBL
  if (v.motDePasse.length < 8) erreurs.motDePasse = v.motDePasse ? MDP : OBL
  if (Object.keys(erreurs).length) return { erreurs, valeurs: { nomComplet: v.nomComplet } }

  if (!invitation.compte_existe) {
    const [prenom, ...reste] = v.nomComplet.split(/\s+/)
    const { error } = await clientAdmin().auth.admin.createUser({
      email: invitation.email,
      password: v.motDePasse,
      email_confirm: true, // l'e-mail est prouvé par le lien d'invitation
      user_metadata: { prenom, nom: reste.join(" ") },
    })
    if (error) {
      if (/password/i.test(error.message)) return { erreurs: { motDePasse: "Mot de passe trop simple ou déjà divulgué. Choisissez-en un autre." }, valeurs: { nomComplet: v.nomComplet } }
      return { message: "La création du compte a échoué. Réessayez.", valeurs: { nomComplet: v.nomComplet } }
    }
  }
  const { error: errCnx } = await anonyme.auth.signInWithPassword({ email: invitation.email, password: v.motDePasse })
  if (errCnx) return { erreurs: { motDePasse: "Mot de passe incorrect." }, valeurs: { nomComplet: v.nomComplet } }
  const { data: slug, error } = await anonyme.rpc("accepter_invitation", { p_jeton_hash: hash })
  if (error) return { message: error.message }
  redirect(`/${slug}/accueil`)
}

export async function seDeconnecter() {
  const supabase = await clientServeur()
  await supabase.auth.signOut()
  redirect("/connexion")
}
