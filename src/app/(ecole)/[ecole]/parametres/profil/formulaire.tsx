"use client"

import { CircleUserRoundIcon, LogOutIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { ChampTelephone, ChampTexte } from "@/components/produit/champs"
import { ImageCliquable } from "@/components/produit/image-cliquable"
import { FormulaireSection, Section, useFormulaire } from "@/components/produit/parametres"
import { initiales } from "@/lib/format"
import { enregistrerProfil } from "@/server/actions/parametres"
import { seDeconnecter } from "@/server/actions/auth"

type Props = {
  slug: string
  pays: string
  indicatif: string
  profil: { prenom: string; nom: string; email: string; telephone: string; photo: string | null }
}

export function FormulaireProfil({ slug, pays, indicatif, profil }: Props) {
  return (
    <Page largeur="formulaire">
      <EnTetePage titre="Mon profil" sousTitre="Vos informations de connexion." icone={CircleUserRoundIcon} />
      <FormulaireSection action={enregistrerProfil} version={JSON.stringify(profil)}>
        <input type="hidden" name="ecole" value={slug} />
        <input type="hidden" name="pays" value={pays} />
        <Champs indicatif={indicatif} profil={profil} />
      </FormulaireSection>
      <form action={seDeconnecter}>
        <Button type="submit" variant="outline">
          <LogOutIcon data-icon="inline-start" />
          Se déconnecter
        </Button>
      </form>
    </Page>
  )
}

function Champs({ indicatif, profil }: Pick<Props, "indicatif" | "profil">) {
  const { etat } = useFormulaire()
  const e = etat.erreurs ?? {}
  return (
    <>
      <Section titre="Informations">
        <ImageCliquable cible="photo" url={profil.photo} initiales={initiales(`${profil.prenom} ${profil.nom}`)} libelle="Changer la photo" />
        <div className="grid gap-4 sm:grid-cols-2">
          <ChampTexte label="Prénom" name="prenom" autoComplete="given-name" defaultValue={profil.prenom} erreur={e.prenom} />
          <ChampTexte label="Nom" name="nom" autoComplete="family-name" defaultValue={profil.nom} erreur={e.nom} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ChampTelephone label="Téléphone" name="telephone" indicatif={indicatif} facultatif defaultValue={profil.telephone} placeholder="ex. 90 12 34 56" erreur={e.telephone} />
          <ChampTexte label="E-mail" name="email" type="email" autoComplete="email" defaultValue={profil.email} erreur={e.email} />
        </div>
      </Section>
      <Section titre="Mot de passe" description="Laissez vide pour garder le mot de passe actuel.">
        <div className="grid gap-4 sm:grid-cols-2">
          <ChampTexte label="Mot de passe actuel" name="motDePasseActuel" type="password" autoComplete="current-password" erreur={e.motDePasseActuel} />
          <ChampTexte label="Nouveau mot de passe" name="nouveauMotDePasse" type="password" autoComplete="new-password" aide="8 caractères minimum." erreur={e.nouveauMotDePasse} />
        </div>
      </Section>
    </>
  )
}
