"use client"

import * as React from "react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { ChampTexte } from "@/components/produit/champs"
import { accepterInvitation, type EtatFormulaire } from "@/server/actions/auth"

export function FormulaireInvitation({ jeton, email, compteExiste }: { jeton: string; email: string; compteExiste: boolean }) {
  const [etat, action, enCours] = React.useActionState<EtatFormulaire, FormData>(accepterInvitation, {})
  return (
    <form action={action} noValidate>
      <input type="hidden" name="jeton" value={jeton} />
      <FieldGroup>
        {etat.message && (
          <Alert variant="destructive">
            <AlertDescription>{etat.message}</AlertDescription>
          </Alert>
        )}
        {!compteExiste && <ChampTexte label="Nom complet" name="nomComplet" autoComplete="name" placeholder="ex. Yao Mensah" defaultValue={etat.valeurs?.nomComplet} erreur={etat.erreurs?.nomComplet} />}
        <ChampTexte label="E-mail" value={email} disabled readOnly />
        <ChampTexte
          label={compteExiste ? "Mot de passe de votre compte" : "Mot de passe"}
          name="motDePasse"
          type="password"
          autoComplete={compteExiste ? "current-password" : "new-password"}
          aide={compteExiste ? undefined : "8 caractères minimum."}
          erreur={etat.erreurs?.motDePasse}
        />
        <Button type="submit" className="w-full" disabled={enCours}>
          {enCours && <Spinner data-icon="inline-start" />}
          Rejoindre l&apos;école
        </Button>
      </FieldGroup>
    </form>
  )
}
