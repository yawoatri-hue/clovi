"use client"

import * as React from "react"
import Link from "next/link"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Spinner } from "@/components/ui/spinner"
import { ChampTexte } from "@/components/produit/champs"
import { PAYS } from "@/lib/constantes"
import { creerCompteEcole, type EtatFormulaire } from "@/server/actions/auth"

export function FormulaireInscription({ connecte }: { connecte: boolean }) {
  const [etat, action, enCours] = React.useActionState<EtatFormulaire, FormData>(creerCompteEcole, {})
  const v = etat.valeurs ?? {}
  const e = etat.erreurs ?? {}
  return (
    <form action={action} className="flex flex-col gap-6" noValidate>
      <FieldGroup>
        {etat.message && (
          <Alert variant="destructive">
            <AlertDescription>{etat.message}</AlertDescription>
          </Alert>
        )}
        <ChampTexte label="Nom de l'école" name="ecole" placeholder="ex. Groupe scolaire Les Étoiles" defaultValue={v.ecole} erreur={e.ecole} />
        <Field data-invalid={e.pays ? true : undefined}>
          <FieldLabel htmlFor="pays">Pays</FieldLabel>
          <NativeSelect id="pays" name="pays" defaultValue={v.pays || "TG"} aria-invalid={e.pays ? true : undefined} className="w-full">
            {PAYS.map((p) => (
              <NativeSelectOption key={p.code} value={p.code}>
                {p.nom}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          {e.pays && <FieldError>{e.pays}</FieldError>}
        </Field>
        {!connecte && (
          <>
            <div className="grid grid-cols-2 gap-4">
              <ChampTexte label="Prénom" name="prenom" autoComplete="given-name" defaultValue={v.prenom} erreur={e.prenom} />
              <ChampTexte label="Nom" name="nom" autoComplete="family-name" defaultValue={v.nom} erreur={e.nom} />
            </div>
            <ChampTexte label="E-mail" name="email" type="email" autoComplete="email" placeholder="ex. nom@ecole.com" defaultValue={v.email} erreur={e.email} />
            <ChampTexte label="Mot de passe" name="motDePasse" type="password" autoComplete="new-password" aide="8 caractères minimum." erreur={e.motDePasse} />
          </>
        )}
        <Button type="submit" className="w-full" disabled={enCours}>
          {enCours && <Spinner data-icon="inline-start" />}
          Créer mon école
        </Button>
      </FieldGroup>
      {!connecte && (
        <p className="text-sm text-muted-foreground">
          Déjà un compte ?{" "}
          <Link href="/connexion" className="text-primary">
            Se connecter
          </Link>
        </p>
      )}
    </form>
  )
}
