"use client"

import * as React from "react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { ChampTexte } from "@/components/produit/champs"
import { changerMotDePasse, type EtatFormulaire } from "@/server/actions/auth"

export function FormulaireNouveauMdp() {
  const [etat, action, enCours] = React.useActionState<EtatFormulaire, FormData>(changerMotDePasse, {})
  return (
    <form action={action} noValidate>
      <FieldGroup>
        {etat.message && (
          <Alert variant="destructive">
            <AlertDescription>{etat.message}</AlertDescription>
          </Alert>
        )}
        <ChampTexte label="Nouveau mot de passe" name="motDePasse" type="password" autoComplete="new-password" erreur={etat.erreurs?.motDePasse} />
        <ChampTexte label="Confirmer le mot de passe" name="confirmation" type="password" autoComplete="new-password" erreur={etat.erreurs?.confirmation} />
        <Button type="submit" className="w-full" disabled={enCours}>
          {enCours && <Spinner data-icon="inline-start" />}
          Enregistrer et me connecter
        </Button>
      </FieldGroup>
    </form>
  )
}
