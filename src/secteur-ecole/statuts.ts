// Table unique des statuts (spec §7.4) : objet + statut → libellé et variante de Badge.

export type VarianteStatut = "success" | "warning" | "destructive" | "info" | "outline"
type Def = { libelle: string; variante: VarianteStatut; barre?: boolean }

export const STATUTS = {
  echeance: {
    payee: { libelle: "Payée", variante: "success" },
    due: { libelle: "Due", variante: "info" },
    en_retard: { libelle: "En retard", variante: "destructive" },
    partiellement_payee: { libelle: "Partiellement payée", variante: "warning" },
    en_attente: { libelle: "En attente", variante: "warning" },
    a_venir: { libelle: "À venir", variante: "outline" },
    annulee: { libelle: "Annulée", variante: "outline", barre: true },
  },
  eleve: {
    a_jour: { libelle: "À jour", variante: "success" },
    due: { libelle: "Due", variante: "info" },
    en_retard: { libelle: "En retard", variante: "destructive" },
    partiellement_payee: { libelle: "Partiellement payée", variante: "warning" },
    archive: { libelle: "Archivé", variante: "outline" },
  },
  paiement: {
    confirme: { libelle: "Confirmé", variante: "success" },
    a_verifier: { libelle: "À vérifier", variante: "warning" },
    en_attente: { libelle: "En attente", variante: "warning" },
    echoue: { libelle: "Échoué", variante: "destructive" },
    annule: { libelle: "Annulé", variante: "outline" },
  },
  relance: {
    prete: { libelle: "Prête", variante: "info" },
    programmee: { libelle: "Programmée", variante: "outline" },
    envoyee: { libelle: "Envoyée", variante: "info" },
    recue: { libelle: "Reçue", variante: "outline" },
    lue: { libelle: "Lue", variante: "outline" },
    lien_ouvert: { libelle: "Lien ouvert", variante: "info" },
    payee: { libelle: "Payé après relance", variante: "success" },
    echec: { libelle: "Échec", variante: "destructive" },
    passee: { libelle: "Passée", variante: "outline" },
    remplacee: { libelle: "Remplacée", variante: "outline" },
    inutile: { libelle: "Inutile", variante: "outline" },
  },
  recu: {
    envoye: { libelle: "Envoyé", variante: "success" },
    non_envoye: { libelle: "Non envoyé", variante: "warning" },
    annule: { libelle: "Annulé", variante: "destructive" },
  },
  relancesFrais: {
    active: { libelle: "Active", variante: "success" },
    pause: { libelle: "En pause", variante: "warning" },
  },
  frais: {
    actif: { libelle: "Actif", variante: "success" },
    archive: { libelle: "Archivé", variante: "outline" },
  },
  ecole: {
    essai: { libelle: "Essai", variante: "info" },
    active: { libelle: "Actif", variante: "success" },
    a_vie: { libelle: "À vie", variante: "success" },
    impaye: { libelle: "Impayé", variante: "destructive" },
    suspendue: { libelle: "Suspendu", variante: "warning" },
    lecture_seule: { libelle: "Lecture seule", variante: "outline" },
  },
  facture: {
    payee: { libelle: "Payée", variante: "success" },
    en_attente: { libelle: "En attente", variante: "warning" },
    en_retard: { libelle: "En retard", variante: "destructive" },
    annulee: { libelle: "Annulée", variante: "outline" },
  },
  ticket: {
    nouveau: { libelle: "Nouveau", variante: "info" },
    en_cours: { libelle: "En cours", variante: "warning" },
    resolu: { libelle: "Résolu", variante: "success" },
  },
  membre: {
    actif: { libelle: "Actif", variante: "success" },
    invite: { libelle: "Invité", variante: "outline" },
    desactive: { libelle: "Retiré", variante: "outline" },
  },
} satisfies Record<string, Record<string, Def>>

export type ObjetStatut = keyof typeof STATUTS

export function statut(objet: ObjetStatut, cle: string): Def {
  const t = STATUTS[objet] as Record<string, Def>
  return t[cle] ?? { libelle: cle, variante: "outline" }
}
