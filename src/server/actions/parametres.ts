"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { LIMITES, paysDe } from "@/lib/constantes"
import { lireDate, lireHeure, lireTelephone } from "@/lib/format"
import { MODULES, type Niveau } from "@/secteur-ecole/modules"
import type { EtatFormulaire } from "@/server/actions/types"
import { ecoleCourante, utilisateur } from "@/server/contexte"
import { emailInvitation, envoyerEmail } from "@/server/email"
import { empreinte, nouveauJeton } from "@/server/jetons"
import { lire, MDP, MDP_REFUSE, OBL, origine } from "@/server/outils"

type ErreurBase = { message: string; code?: string; hint?: string } | null

/** Message lisible d'une erreur de la base : nos messages métier (P0001, 22023) passent tels quels. */
function messageErreur(e: ErreurBase, defaut = "L'enregistrement a échoué. Réessayez.") {
  if (!e) return defaut
  if (e.code === "P0001" || e.code === "22023" || e.code === "42501") return e.message
  return defaut
}

/** Contexte d'une action de Paramètres : seule l'administration de l'école peut écrire (§5.1). */
async function contexteAdmin(slug: string) {
  const c = await ecoleCourante(slug)
  if (c.membre.role !== "administrateur") throw new Error("Accès refusé.")
  return c
}

async function journal(supabase: Awaited<ReturnType<typeof ecoleCourante>>["supabase"], ecole: string, action: string, objetType?: string, objetId?: string, avant?: unknown, apres?: unknown) {
  await supabase.rpc("journaliser", { p_ecole: ecole, p_action: action, p_objet_type: objetType ?? null, p_objet_id: objetId ?? null, p_avant: avant ?? null, p_apres: apres ?? null })
}

const rafraichir = (slug: string) => revalidatePath(`/${slug}`, "layout")

// ================================================================== 2.1 Mon profil
export async function enregistrerProfil(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const { supabase, user, profil } = await utilisateur()
  const v = lire(fd, "ecole", "pays", "prenom", "nom", "telephone", "email", "motDePasseActuel", "nouveauMotDePasse")
  const erreurs: Record<string, string> = {}
  if (!v.prenom) erreurs.prenom = OBL
  if (!v.nom) erreurs.nom = OBL
  let tel: string | null = null
  if (v.telephone) {
    const t = lireTelephone(v.telephone, v.pays || "TG")
    if (t.ok) tel = t.e164
    else erreurs.telephone = t.erreur
  }
  if (!v.email) erreurs.email = OBL
  else if (!z.email().safeParse(v.email).success) erreurs.email = "E-mail invalide."
  if (v.nouveauMotDePasse || v.motDePasseActuel) {
    if (!v.motDePasseActuel) erreurs.motDePasseActuel = OBL
    if (v.nouveauMotDePasse.length < LIMITES.motDePasseMin) erreurs.nouveauMotDePasse = v.nouveauMotDePasse ? MDP : OBL
  }
  if (Object.keys(erreurs).length) return { erreurs }

  if (v.nouveauMotDePasse) {
    const { error } = await supabase.auth.signInWithPassword({ email: user.email!, password: v.motDePasseActuel })
    if (error) return { erreurs: { motDePasseActuel: "Mot de passe incorrect." } }
    const maj = await supabase.auth.updateUser({ password: v.nouveauMotDePasse })
    if (maj.error) return { erreurs: { nouveauMotDePasse: MDP_REFUSE } }
  }

  const { error } = await supabase.from("profils").update({ prenom: v.prenom, nom: v.nom, telephone: tel }).eq("id", user.id)
  if (error) return { message: messageErreur(error) }

  let message: string | undefined
  if (v.email.toLowerCase() !== profil.email.toLowerCase()) {
    const r = await supabase.auth.updateUser({ email: v.email }, { emailRedirectTo: `${await origine()}/auth/confirmer?suite=/` })
    if (r.error) return { erreurs: { email: /already|exists|registered/i.test(r.error.message) ? "Un compte existe déjà avec cet e-mail." : "E-mail refusé." } }
    message = `Un lien de confirmation a été envoyé à ${v.email}. L'adresse changera après sa confirmation.`
  }
  if (v.ecole) rafraichir(v.ecole)
  return { ok: true, message }
}

// ================================================================== 2.2 École
const identifiantSchema = z.array(z.object({ nom: z.string().trim().max(LIMITES.identifiantNom), numero: z.string().trim().max(LIMITES.identifiantNumero) })).max(LIMITES.identifiantsLegaux)

export async function enregistrerEcole(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "ecole", "nom", "pays", "ville", "adresse", "contactCivilite", "contactNom", "contactFonction", "contactTelephone", "identifiants")
  const { supabase, ecole } = await contexteAdmin(v.ecole)
  const erreurs: Record<string, string> = {}
  if (!v.nom) erreurs.nom = OBL
  const pays = paysDe(v.pays)
  if (!pays) erreurs.pays = OBL
  if (!v.contactNom) erreurs.contactNom = OBL
  if (!v.contactFonction) erreurs.contactFonction = OBL
  let tel = ""
  if (!v.contactTelephone) erreurs.contactTelephone = OBL
  else {
    const t = lireTelephone(v.contactTelephone, v.pays)
    if (t.ok) tel = t.e164
    else erreurs.contactTelephone = t.erreur
  }
  let identifiants: { nom: string; numero: string }[] = []
  try {
    const r = identifiantSchema.safeParse(JSON.parse(v.identifiants || "[]"))
    if (!r.success) erreurs.identifiants = "6 identifiants au plus."
    else {
      identifiants = r.data.filter((i) => i.nom || i.numero)
      const incomplet = identifiants.findIndex((i) => !i.nom || !i.numero)
      if (incomplet >= 0) erreurs[`identifiant.${incomplet}`] = OBL
    }
  } catch {
    erreurs.identifiants = "Liste invalide."
  }
  if (Object.keys(erreurs).length) return { erreurs }

  const apres = {
    nom: v.nom,
    pays: pays!.code,
    indicatif: pays!.indicatif,
    fuseau: pays!.fuseau,
    ville: v.ville || null,
    adresse: v.adresse || null,
    contact_civilite: v.contactCivilite === "Mme" ? "Mme" : "M.",
    contact_nom: v.contactNom,
    contact_fonction: v.contactFonction,
    contact_telephone: tel,
    identifiants_legaux: identifiants,
  }
  const { data: avant } = await supabase.from("ecoles").select("nom, pays, ville, adresse, contact_civilite, contact_nom, contact_fonction, contact_telephone, identifiants_legaux").eq("id", ecole.id).single()
  const { error } = await supabase.from("ecoles").update(apres).eq("id", ecole.id)
  if (error) return { message: messageErreur(error) }
  await journal(supabase, ecole.id, "ecole.modifier", "ecole", ecole.id, avant, apres)
  rafraichir(v.ecole)
  return { ok: true }
}

export async function fermerCompte(slug: string, nomTape: string): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  const { error } = await supabase.rpc("demander_fermeture", { p_ecole: ecole.id, p_nom_tape: nomTape })
  if (error) return error.hint === "nom_different" ? { erreurs: { nomTape: "Le nom ne correspond pas." } } : { message: messageErreur(error) }
  rafraichir(slug)
  return { ok: true }
}

// ================================================================== 2.3 / 2.4 Membres et accès
function lireAcces(brut: string): Record<string, Niveau> {
  const o = JSON.parse(brut || "{}") as Record<string, string>
  return Object.fromEntries(MODULES.map((m) => [m.cle, (["aucun", "voir", "modifier"].includes(o[m.cle]) ? o[m.cle] : "aucun") as Niveau]))
}

async function envoyerInvitation(slug: string, ecoleNom: string, invitePar: string, email: string, jeton: string) {
  const lien = `${await origine()}/invitation/${jeton}`
  return envoyerEmail({ a: email, ...emailInvitation({ ecole: ecoleNom, invitePar, lien }) })
}

export async function inviterMembre(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "ecole", "email", "acces")
  const { supabase, ecole, profil } = await contexteAdmin(v.ecole)
  if (!v.email) return { erreurs: { email: OBL } }
  if (!z.email().safeParse(v.email).success) return { erreurs: { email: "E-mail invalide." } }
  const acces = lireAcces(v.acces)
  if (Object.values(acces).every((n) => n === "aucun")) return { erreurs: { acces: "Ouvrez au moins un module." } }
  const jeton = nouveauJeton()
  const { error } = await supabase.rpc("inviter_membre", { p_ecole: ecole.id, p_email: v.email, p_acces: acces, p_jeton_hash: empreinte(jeton) })
  if (error) return error.hint === "deja_membre" ? { erreurs: { email: error.message } } : { message: messageErreur(error) }
  const envoye = await envoyerInvitation(v.ecole, ecole.nom, `${profil.prenom} ${profil.nom}`.trim(), v.email, jeton)
  rafraichir(v.ecole)
  return { ok: true, message: envoye ? `Invitation envoyée à ${v.email.toLowerCase()}.` : "Invitation créée, mais l'e-mail n'est pas parti. Renvoyez-la." }
}

export async function renvoyerInvitation(slug: string, membreId: string): Promise<EtatFormulaire> {
  const { supabase, ecole, profil } = await contexteAdmin(slug)
  const { data: m } = await supabase.from("membres").select("email, statut").eq("id", membreId).eq("ecole_id", ecole.id).single()
  if (!m || m.statut !== "invite") return { message: "Cette invitation a déjà été acceptée." }
  const jeton = nouveauJeton()
  const { error } = await supabase.rpc("renouveler_invitation", { p_membre: membreId, p_jeton_hash: empreinte(jeton) })
  if (error) return { message: messageErreur(error) }
  const envoye = await envoyerInvitation(slug, ecole.nom, `${profil.prenom} ${profil.nom}`.trim(), m.email, jeton)
  return envoye ? { ok: true, message: `Invitation renvoyée à ${m.email}.` } : { message: "L'e-mail n'est pas parti. Réessayez." }
}

export async function modifierAcces(slug: string, membreId: string, accesBrut: string): Promise<EtatFormulaire> {
  const { supabase } = await contexteAdmin(slug)
  const acces = lireAcces(accesBrut)
  if (Object.values(acces).every((n) => n === "aucun")) return { erreurs: { acces: "Ouvrez au moins un module." } }
  const { error } = await supabase.rpc("modifier_acces_membre", { p_membre: membreId, p_acces: acces })
  if (error) return { message: messageErreur(error) }
  rafraichir(slug)
  return { ok: true, message: "Accès modifiés." }
}

export async function retirerMembre(slug: string, membreId: string): Promise<EtatFormulaire> {
  const { supabase } = await contexteAdmin(slug)
  const { error } = await supabase.rpc("retirer_membre", { p_membre: membreId })
  if (error) return { message: messageErreur(error) }
  rafraichir(slug)
  return { ok: true, message: "Membre retiré." }
}

export async function transfererAdministration(slug: string, membreId: string, quitter: boolean): Promise<EtatFormulaire> {
  const { supabase } = await contexteAdmin(slug)
  const { error } = await supabase.rpc("transferer_admin", { p_membre: membreId, p_quitter: quitter })
  if (error) return { message: messageErreur(error) }
  rafraichir(slug)
  return { ok: true, message: quitter ? "Rôle d'administrateur transféré." : "Administrateur ajouté." }
}

// ================================================================== 2.5 Relances (appliqué tout de suite)
const REGLAGES_IMMEDIATS = ["mode_envoi", "consentement_parents", "reessayer_echec", "prevenir_echecs", "jours_envoi", "payer_enfant_par_enfant", "modes_acceptes", "version_confirmation"] as const
type Reglage = (typeof REGLAGES_IMMEDIATS)[number]

export async function reglerEcole(slug: string, cle: Reglage, valeur: unknown): Promise<EtatFormulaire> {
  if (!REGLAGES_IMMEDIATS.includes(cle)) return { message: "Réglage inconnu." }
  const { supabase, ecole } = await contexteAdmin(slug)
  const { data: avant } = await supabase.from("ecoles").select("mode_envoi, consentement_parents, jours_envoi, modes_acceptes").eq("id", ecole.id).single()

  if (cle === "mode_envoi") {
    if (valeur !== "manuel" && valeur !== "automatique") return { message: "Mode inconnu." }
    if (valeur === "automatique" && !avant?.consentement_parents) return { erreurs: { consentement: "Confirmez que les parents acceptent de recevoir vos messages." } }
  }
  if (cle === "jours_envoi") {
    const j = (valeur as number[]).filter((x) => Number.isInteger(x) && x >= 1 && x <= 7)
    if (!j.length) return { erreurs: { jours: "Choisissez au moins un jour." } }
    valeur = [...new Set(j)].sort()
  }
  if (cle === "modes_acceptes") {
    const ok = ["mobile_money", "virement", "especes", "autre"]
    const m = (valeur as string[]).filter((x) => ok.includes(x))
    if (!m.length) return { erreurs: { modes: "Gardez au moins un mode de paiement." } }
    valeur = ok.filter((x) => m.includes(x))
  }
  if (cle === "version_confirmation" && ![1, 2, 3].includes(valeur as number)) return { message: "Version inconnue." }
  if (["consentement_parents", "reessayer_echec", "prevenir_echecs", "payer_enfant_par_enfant"].includes(cle) && typeof valeur !== "boolean") return { message: "Valeur invalide." }

  const patch: Record<string, unknown> = { [cle]: valeur }
  // Retirer le consentement repasse l'envoi en manuel
  if (cle === "consentement_parents" && valeur === false && avant?.mode_envoi === "automatique") patch.mode_envoi = "manuel"
  const { error } = await supabase.from("ecoles").update(patch).eq("id", ecole.id)
  if (error) return { message: messageErreur(error) }
  await journal(supabase, ecole.id, `ecole.regler.${cle}`, "ecole", ecole.id, avant ? { [cle]: (avant as Record<string, unknown>)[cle] } : null, patch)
  rafraichir(slug)
  return { ok: true }
}

export async function modifierRappel(slug: string, rappelId: string, patch: { moment?: string; jours?: number | null; heure?: string; actif?: boolean; version?: number }): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  const { data: r } = await supabase.from("rappels").select("id, ordre, moment, jours, heure, actif, version").eq("id", rappelId).eq("ecole_id", ecole.id).single()
  if (!r) return { message: "Rappel introuvable." }
  const maj: Record<string, unknown> = {}
  if (patch.moment !== undefined) {
    if (!["avant", "jour_meme", "apres"].includes(patch.moment)) return { message: "Moment inconnu." }
    maj.moment = patch.moment
    maj.jours = patch.moment === "jour_meme" ? null : (patch.jours ?? r.jours ?? 3)
  } else if (patch.jours !== undefined) {
    if (r.moment === "jour_meme") return { message: "Pas de jours le jour même." }
    if (!Number.isInteger(patch.jours) || patch.jours! < LIMITES.joursRappelMin || patch.jours! > LIMITES.joursRappelMax) return { erreurs: { jours: "Entre 1 et 60 jours." } }
    maj.jours = patch.jours
  }
  if (patch.heure !== undefined) {
    const h = lireHeure(patch.heure)
    if (!h) return { erreurs: { heure: patch.heure.trim() ? "Heure invalide (HH:MM)." : OBL } }
    maj.heure = h
  }
  if (patch.actif !== undefined) maj.actif = !!patch.actif
  if (patch.version !== undefined) {
    if (![1, 2, 3].includes(patch.version)) return { message: "Version inconnue." }
    maj.version = patch.version
  }
  const { error } = await supabase.from("rappels").update(maj).eq("id", rappelId)
  if (error) return { message: messageErreur(error) }
  await journal(supabase, ecole.id, "rappel.modifier", "rappel", rappelId, r, maj)
  rafraichir(slug)
  return { ok: true }
}

export async function enregistrerPause(slug: string, active: boolean, du: string | null, au: string | null): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  const { data: avant } = await supabase.from("pauses_ecole").select("id, du, au").eq("ecole_id", ecole.id)
  if (!active) {
    if (avant?.length) await supabase.from("pauses_ecole").delete().eq("ecole_id", ecole.id)
    await journal(supabase, ecole.id, "pause.retirer", "ecole", ecole.id, avant, null)
    rafraichir(slug)
    return { ok: true }
  }
  const d = du ? lireDate(du) ?? du : null
  const a = au ? lireDate(au) ?? au : null
  const erreurs: Record<string, string> = {}
  if (!d) erreurs.du = OBL
  if (!a) erreurs.au = OBL
  if (d && a && a < d) erreurs.au = "La fin doit être après le début."
  if (Object.keys(erreurs).length) return { erreurs }
  if (avant?.length) await supabase.from("pauses_ecole").delete().eq("ecole_id", ecole.id)
  const { error } = await supabase.from("pauses_ecole").insert({ ecole_id: ecole.id, du: d, au: a })
  if (error) return { message: messageErreur(error) }
  await journal(supabase, ecole.id, "pause.regler", "ecole", ecole.id, avant, { du: d, au: a })
  rafraichir(slug)
  return { ok: true }
}

// ================================================================== 2.7 Paiement
export async function relierCompteMarchand(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "ecole", "agregateur", "site", "cle")
  const { supabase, ecole } = await contexteAdmin(v.ecole)
  const erreurs: Record<string, string> = {}
  if (!["cinetpay", "paydunya", "fedapay", "kkiapay"].includes(v.agregateur)) erreurs.agregateur = OBL
  if (!v.site) erreurs.site = OBL
  if (!v.cle) erreurs.cle = OBL
  if (Object.keys(erreurs).length) return { erreurs }
  // Le test réel de la liaison auprès de l'agrégateur arrive avec les paiements (lot 3).
  const { error } = await supabase.rpc("enregistrer_compte_marchand", { p_ecole: ecole.id, p_agregateur: v.agregateur, p_site: v.site, p_cle: v.cle })
  if (error) return { message: messageErreur(error) }
  rafraichir(v.ecole)
  return { ok: true, message: "Compte marchand relié." }
}

export async function delierCompteMarchand(slug: string): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  const { error } = await supabase.rpc("delier_compte_marchand", { p_ecole: ecole.id })
  if (error) return { message: messageErreur(error) }
  rafraichir(slug)
  return { ok: true, message: "Compte marchand délié." }
}

export async function enregistrerNumeroRecu(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "ecole", "prefixe", "prochain")
  const { supabase, ecole } = await contexteAdmin(v.ecole)
  const prefixe = v.prefixe.toUpperCase().replace(/-+$/, "")
  const erreurs: Record<string, string> = {}
  if (!prefixe) erreurs.prefixe = OBL
  else if (!/^[A-Z0-9]{1,8}$/.test(prefixe)) erreurs.prefixe = "Lettres et chiffres, 8 au plus."
  const n = Number(v.prochain.replace(/\s/g, ""))
  if (!v.prochain) erreurs.prochain = OBL
  else if (!Number.isInteger(n) || n < 1) erreurs.prochain = "Nombre entier à partir de 1."
  if (Object.keys(erreurs).length) return { erreurs }
  const { error } = await supabase.rpc("regler_numero_recu", { p_ecole: ecole.id, p_prefixe: prefixe, p_prochain: n })
  if (error) return error.hint === "numero_recu" ? { erreurs: { prochain: error.message } } : { message: messageErreur(error) }
  rafraichir(v.ecole)
  return { ok: true }
}

// ================================================================== 2.8 Année scolaire
export async function enregistrerAnnee(_: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const v = lire(fd, "ecole", "annee", "nom", "debut", "fin")
  const { supabase, ecole } = await contexteAdmin(v.ecole)
  const erreurs: Record<string, string> = {}
  if (!v.nom) erreurs.nom = OBL
  if (!v.debut) erreurs.debut = OBL
  if (!v.fin) erreurs.fin = OBL
  if (v.debut && v.fin && v.fin <= v.debut) erreurs.fin = "La fin doit être après le début."
  if (Object.keys(erreurs).length) return { erreurs }
  const { data: avant } = await supabase.from("annees_scolaires").select("nom, debut, fin").eq("id", v.annee).eq("ecole_id", ecole.id).single()
  const apres = { nom: v.nom, debut: v.debut, fin: v.fin }
  const { error } = await supabase.from("annees_scolaires").update(apres).eq("id", v.annee).eq("ecole_id", ecole.id)
  if (error) return { message: messageErreur(error) }
  await journal(supabase, ecole.id, "annee.modifier", "annee", v.annee, avant, apres)
  rafraichir(v.ecole)
  return { ok: true }
}

export async function enregistrerClasse(slug: string, c: { id?: string; nom: string; niveau: string; cycleId: string; anneeId: string; suivanteId?: string | null }): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  const erreurs: Record<string, string> = {}
  const nom = c.nom.trim()
  const niveau = (c.niveau || nom.split(/\s+/)[0]).trim()
  if (!nom) erreurs.nom = OBL
  if (!c.cycleId) erreurs.cycle = OBL
  if (Object.keys(erreurs).length) return { erreurs }
  const { data: doublon } = await supabase.from("classes").select("id").eq("annee_id", c.anneeId).ilike("nom", nom).neq("id", c.id ?? "00000000-0000-0000-0000-000000000000").maybeSingle()
  if (doublon) return { erreurs: { nom: "Cette classe existe déjà." } }
  if (c.id) {
    const { data: avant } = await supabase.from("classes").select("nom, niveau, cycle_id, classe_suivante_id").eq("id", c.id).single()
    const apres = { nom, niveau, cycle_id: c.cycleId, classe_suivante_id: c.suivanteId || null }
    const { error } = await supabase.from("classes").update(apres).eq("id", c.id).eq("ecole_id", ecole.id)
    if (error) return { message: messageErreur(error) }
    await journal(supabase, ecole.id, "classe.modifier", "classe", c.id, avant, apres)
  } else {
    const { data: der } = await supabase.from("classes").select("ordre").eq("annee_id", c.anneeId).order("ordre", { ascending: false }).limit(1).maybeSingle()
    const { data, error } = await supabase
      .from("classes")
      .insert({ ecole_id: ecole.id, annee_id: c.anneeId, cycle_id: c.cycleId, nom, niveau, ordre: (der?.ordre ?? 0) + 1, classe_suivante_id: c.suivanteId || null })
      .select("id")
      .single()
    if (error) return { message: messageErreur(error) }
    await journal(supabase, ecole.id, "classe.ajouter", "classe", data.id, null, { nom, niveau })
  }
  rafraichir(slug)
  return { ok: true, message: c.id ? "Classe modifiée." : "Classe ajoutée." }
}

export async function supprimerClasse(slug: string, classeId: string): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  const { count } = await supabase.from("inscriptions").select("id", { count: "exact", head: true }).eq("classe_id", classeId)
  if (count) return { message: `Cette classe a ${count} élève${count > 1 ? "s" : ""} : changez-les de classe avant de la supprimer.` }
  const { data: avant } = await supabase.from("classes").select("nom").eq("id", classeId).single()
  const { error } = await supabase.from("classes").delete().eq("id", classeId).eq("ecole_id", ecole.id)
  if (error) return { message: messageErreur(error, "Cette classe est utilisée par un frais : retirez-la du frais d'abord.") }
  await journal(supabase, ecole.id, "classe.supprimer", "classe", classeId, avant, null)
  rafraichir(slug)
  return { ok: true, message: "Classe supprimée." }
}

export async function deplacerClasse(slug: string, classeId: string, sens: -1 | 1): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  const { data: c } = await supabase.from("classes").select("id, ordre, annee_id, cycle_id").eq("id", classeId).eq("ecole_id", ecole.id).single()
  if (!c) return { message: "Classe introuvable." }
  const q = supabase.from("classes").select("id, ordre").eq("annee_id", c.annee_id).eq("cycle_id", c.cycle_id)
  const { data: voisine } = await (sens < 0 ? q.lt("ordre", c.ordre).order("ordre", { ascending: false }) : q.gt("ordre", c.ordre).order("ordre")).limit(1).maybeSingle()
  if (!voisine) return { ok: true }
  await supabase.from("classes").update({ ordre: voisine.ordre }).eq("id", c.id)
  await supabase.from("classes").update({ ordre: c.ordre }).eq("id", voisine.id)
  rafraichir(slug)
  return { ok: true }
}

export async function renommerCycle(slug: string, cycleId: string, nom: string): Promise<EtatFormulaire> {
  const { supabase, ecole } = await contexteAdmin(slug)
  if (!nom.trim()) return { erreurs: { nom: OBL } }
  const { error } = await supabase.from("cycles").update({ nom: nom.trim() }).eq("id", cycleId).eq("ecole_id", ecole.id)
  if (error) return { message: messageErreur(error) }
  await journal(supabase, ecole.id, "cycle.renommer", "cycle", cycleId, null, { nom: nom.trim() })
  rafraichir(slug)
  return { ok: true }
}
