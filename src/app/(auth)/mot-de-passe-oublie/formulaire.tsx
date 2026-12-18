"use client"

import * as React from "react"
import Link from "next/link"
import { MailCheckIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { ChampTexte } from "@/components/produit/champs"
import { demanderReinitialisation, type EtatFormulaire } from "@/server/actions/auth"

export function FormulaireOubli({ lienExpire }: { lienExpire: boolean }) {
  const [etat, action, enCours] = React.useActionState<EtatFormulaire, FormData>(demanderReinitialisation, {})
  if (etat.ok)
    return (
      <div className="flex flex-col gap-6">
        <Alert>
          <MailCheckIcon />
          <AlertTitle>Vérifiez votre boîte e-mail</AlertTitle>
          <AlertDescription>Si un compte existe pour {etat.valeurs?.email}, un lien vient d&apos;être envoyé. Il est valable 1 heure.</AlertDescription>
        </Alert>
        <Link href="/connexion" className="text-sm text-primary">
          Retour à la connexion
        </Link>
      </div>
    )
  return (
    <form action={action} className="flex flex-col gap-6" noValidate>
      <FieldGroup>
        {lienExpire && (
          <Alert variant="destructive">
            <AlertDescription>Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.</AlertDescription>
          </Alert>
        )}
        <ChampTexte label="E-mail" name="email" type="email" autoComplete="email" placeholder="ex. nom@ecole.com" defaultValue={etat.valeurs?.email} erreur={etat.erreurs?.email} />
        <Button type="submit" className="w-full" disabled={enCours}>
          {enCours && <Spinner data-icon="inline-start" />}
          Envoyer le lien
        </Button>
      </FieldGroup>
      <Link href="/connexion" className="text-sm text-primary">
        Retour à la connexion
      </Link>
    </form>
  )
}
