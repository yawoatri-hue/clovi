"use client"

import * as React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { ChampTexte } from "@/components/produit/champs"
import { ErreurFormulaire } from "@/components/produit/erreur-formulaire"
import { seConnecter, type EtatFormulaire } from "@/server/actions/auth"

export function FormulaireConnexion({ suite }: { suite?: string }) {
  const [etat, action, enCours] = React.useActionState<EtatFormulaire, FormData>(seConnecter, {})
  return (
    <form action={action} className="flex flex-col gap-6" noValidate>
      <input type="hidden" name="suite" value={suite ?? "/"} />
      <FieldGroup>
        <ErreurFormulaire message={etat.message} />
        <ChampTexte label="E-mail" name="email" type="email" autoComplete="email" placeholder="ex. nom@ecole.com" defaultValue={etat.valeurs?.email} erreur={etat.erreurs?.email} />
        <ChampTexte label="Mot de passe" name="motDePasse" type="password" autoComplete="current-password" erreur={etat.erreurs?.motDePasse} />
        <Link href="/mot-de-passe-oublie" className="-mt-3 w-fit text-sm text-primary">
          Mot de passe oublié ?
        </Link>
        <Button type="submit" className="w-full" disabled={enCours}>
          {enCours && <Spinner data-icon="inline-start" />}
          Se connecter
        </Button>
      </FieldGroup>
      <p className="text-sm text-muted-foreground">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="text-primary">
          Créer un compte école
        </Link>
      </p>
    </form>
  )
}
