"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { MoreHorizontalIcon, PlusIcon, ShieldCheckIcon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Spinner } from "@/components/ui/spinner"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { BadgeStatut } from "@/components/produit/badge-statut"
import { ChampTexte } from "@/components/produit/champs"
import { EnTetePage, Page } from "@/components/produit/en-tete-page"
import { initiales } from "@/lib/format"
import { ACCES_PAR_DEFAUT, MODULES, NIVEAUX, resumeAcces, type Module, type Niveau } from "@/secteur-ecole/modules"
import { inviterMembre, modifierAcces, renvoyerInvitation, retirerMembre, transfererAdministration } from "@/server/actions/parametres"
import type { EtatFormulaire } from "@/server/actions/types"

export type LigneMembre = {
  id: string
  nom: string
  email: string
  photo: string | null
  role: "administrateur" | "membre"
  acces: Partial<Record<Module, Niveau>>
  statut: "actif" | "invite"
  moi: boolean
}

const TONS = ["bg-primary/10 text-primary", "bg-success/10 text-success", "bg-warning/10 text-warning", "bg-info/10 text-info"]

export function ListeMembres({ slug, lignes }: { slug: string; lignes: LigneMembre[] }) {
  const [inviter, setInviter] = React.useState(false)
  const [acces, setAcces] = React.useState<LigneMembre | null>(null)
  const [confirmer, setConfirmer] = React.useState<{ type: "retirer" | "admin" | "transferer"; m: LigneMembre } | null>(null)
  const admins = lignes.filter((l) => l.role === "administrateur").length

  return (
    <Page largeur="large">
      <EnTetePage
        titre="Membres et accès"
        sousTitre="L'administrateur a tous les droits. Chaque membre ne voit que les modules ouverts pour lui."
        icone={ShieldCheckIcon}
        actions={
          <Button onClick={() => setInviter(true)}>
            <PlusIcon data-icon="inline-start" />
            Inviter un membre
          </Button>
        }
      />
      <Card className="gap-0 overflow-hidden py-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-4">Membre</TableHead>
              <TableHead className="px-4">Rôle</TableHead>
              <TableHead className="px-4">Accès</TableHead>
              <TableHead className="px-4">Statut</TableHead>
              <TableHead className="w-20 px-4 text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lignes.map((m, i) => (
              <TableRow key={m.id}>
                <TableCell className="max-w-72 px-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8">
                      {m.photo && <AvatarImage src={m.photo} alt="" />}
                      <AvatarFallback className={m.statut === "invite" ? "bg-muted text-muted-foreground" : TONS[i % TONS.length]}>{initiales(m.nom.includes("@") ? m.nom[0] : m.nom)}</AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">
                        {m.nom}
                        {m.moi && <span className="font-normal text-muted-foreground"> (vous)</span>}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">{m.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-4">{m.role === "administrateur" ? <Badge>Administrateur</Badge> : <Badge variant="outline">Membre</Badge>}</TableCell>
                <TableCell className="max-w-80 truncate px-4">{resumeAcces({ role: m.role, acces: m.acces })}</TableCell>
                <TableCell className="px-4">
                  <BadgeStatut objet="membre" valeur={m.statut} />
                </TableCell>
                <TableCell className="px-4 text-center">
                  <MenuMembre
                    m={m}
                    slug={slug}
                    admins={admins}
                    onAcces={() => setAcces(m)}
                    onRetirer={() => setConfirmer({ type: "retirer", m })}
                    onAdmin={() => setConfirmer({ type: "admin", m })}
                    onTransferer={() => setConfirmer({ type: "transferer", m })}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <FenetreInviter slug={slug} ouvert={inviter} fermer={() => setInviter(false)} />
      <FenetreAcces key={acces?.id ?? "aucun"} slug={slug} membre={acces} fermer={() => setAcces(null)} />
      <Confirmation slug={slug} demande={confirmer} admins={admins} fermer={() => setConfirmer(null)} />
    </Page>
  )
}

function MenuMembre({ m, slug, admins, onAcces, onRetirer, onAdmin, onTransferer }: { m: LigneMembre; slug: string; admins: number; onAcces: () => void; onRetirer: () => void; onAdmin: () => void; onTransferer: () => void }) {
  const [enCours, demarrer] = React.useTransition()
  const actions: React.ReactNode[] = []
  if (m.role === "membre") actions.push(<DropdownMenuItem key="acces" onClick={onAcces}>Modifier les accès</DropdownMenuItem>)
  if (m.statut === "invite")
    actions.push(
      <DropdownMenuItem
        key="renvoyer"
        onClick={() =>
          demarrer(async () => {
            const r = await renvoyerInvitation(slug, m.id)
            toast.add({ title: r.message ?? "Invitation renvoyée.", type: r.ok ? "success" : "error" })
          })
        }
      >
        Renvoyer l&apos;invitation
      </DropdownMenuItem>
    )
  if (m.role === "membre" && m.statut === "actif") {
    if (admins < 2) actions.push(<DropdownMenuItem key="admin" onClick={onAdmin}>Nommer administrateur</DropdownMenuItem>)
    actions.push(<DropdownMenuItem key="transferer" onClick={onTransferer}>Lui transférer mon rôle</DropdownMenuItem>)
  }
  const peutRetirer = !(m.role === "administrateur" && admins < 2)
  if (!actions.length && !peutRetirer) return <span className="text-muted-foreground">-</span>
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions pour ${m.nom}`} disabled={enCours} />}>
        {enCours ? <Spinner /> : <MoreHorizontalIcon />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {actions.length > 0 && <DropdownMenuGroup>{actions}</DropdownMenuGroup>}
        {actions.length > 0 && peutRetirer && <DropdownMenuSeparator />}
        {peutRetirer && (
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive" onClick={onRetirer}>
              {m.moi ? "Quitter l'école" : m.statut === "invite" ? "Annuler l'invitation" : "Retirer"}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Niveau par module : Aucun, Voir, Voir et modifier. Paramètres reste réservé à l'administrateur. */
function AccesParModule({ valeur, onChange }: { valeur: Record<Module, Niveau>; onChange: (v: Record<Module, Niveau>) => void }) {
  return (
    <ItemGroup className="rounded-lg border">
      {MODULES.map((m) => (
        <Item key={m.cle} size="sm">
          <ItemContent>
            <ItemTitle>{m.libelle}</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ToggleGroup
              value={[valeur[m.cle]]}
              onValueChange={(v: string[]) => v[0] && onChange({ ...valeur, [m.cle]: v[0] as Niveau })}
              variant="outline"
              size="sm"
              aria-label={`Accès à ${m.libelle}`}
            >
              {NIVEAUX.map((n) => (
                <ToggleGroupItem key={n.valeur} value={n.valeur}>
                  {n.libelle}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  )
}

function FenetreInviter({ slug, ouvert, fermer }: { slug: string; ouvert: boolean; fermer: () => void }) {
  const router = useRouter()
  const [acces, setAcces] = React.useState<Record<Module, Niveau>>(ACCES_PAR_DEFAUT)
  const [cle, setCle] = React.useState(0)
  const [etat, envoyer, enCours] = React.useActionState(async (p: EtatFormulaire, fd: FormData) => {
    const r = await inviterMembre(p, fd)
    if (r.ok) {
      toast.add({ title: r.message ?? "Invitation envoyée.", type: "success" })
      fermer()
      setAcces(ACCES_PAR_DEFAUT)
      setCle((c) => c + 1)
      router.refresh()
    }
    return r
  }, {})
  const e = etat.erreurs ?? {}
  return (
    <Dialog open={ouvert} onOpenChange={(o) => !o && fermer()}>
      <DialogContent className="sm:max-w-xl">
        <form key={cle} action={envoyer} noValidate className="contents">
          <DialogHeader>
            <DialogTitle>Inviter un membre</DialogTitle>
            <DialogDescription>Paramètres reste réservé à l&apos;administrateur.</DialogDescription>
          </DialogHeader>
          <input type="hidden" name="ecole" value={slug} />
          <input type="hidden" name="acces" value={JSON.stringify(acces)} />
          <FieldGroup>
            {etat.message && !etat.ok && <FieldError>{etat.message}</FieldError>}
            <ChampTexte label="E-mail" name="email" type="email" placeholder="ex. nom@ecole.com" autoComplete="off" erreur={e.email} />
            <Field data-invalid={e.acces ? true : undefined}>
              <FieldLabel>Accès par module</FieldLabel>
              <AccesParModule valeur={acces} onChange={setAcces} />
              {e.acces && <FieldError>{e.acces}</FieldError>}
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>Annuler</DialogClose>
            <Button type="submit" disabled={enCours}>
              {enCours && <Spinner data-icon="inline-start" />}
              Inviter
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function FenetreAcces({ slug, membre, fermer }: { slug: string; membre: LigneMembre | null; fermer: () => void }) {
  const router = useRouter()
  const [acces, setAcces] = React.useState<Record<Module, Niveau>>(() =>
    membre ? (Object.fromEntries(MODULES.map((m) => [m.cle, membre.acces[m.cle] ?? "aucun"])) as Record<Module, Niveau>) : ACCES_PAR_DEFAUT
  )
  const [erreur, setErreur] = React.useState<string | null>(null)
  const [enCours, demarrer] = React.useTransition()
  return (
    <Dialog open={!!membre} onOpenChange={(o) => !o && fermer()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Modifier les accès</DialogTitle>
          <DialogDescription>{membre?.nom}</DialogDescription>
        </DialogHeader>
        <Field data-invalid={erreur ? true : undefined}>
          <FieldLabel>Accès par module</FieldLabel>
          <AccesParModule valeur={acces} onChange={setAcces} />
          {erreur && <FieldError>{erreur}</FieldError>}
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Annuler</DialogClose>
          <Button
            disabled={enCours}
            onClick={() =>
              demarrer(async () => {
                const r = await modifierAcces(slug, membre!.id, JSON.stringify(acces))
                if (!r.ok) return setErreur(r.erreurs?.acces ?? r.message ?? "L'enregistrement a échoué.")
                toast.add({ title: "Accès modifiés.", type: "success" })
                fermer()
                router.refresh()
              })
            }
          >
            {enCours && <Spinner data-icon="inline-start" />}
            Enregistrer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Confirmation({ slug, demande, admins, fermer }: { slug: string; demande: { type: "retirer" | "admin" | "transferer"; m: LigneMembre } | null; admins: number; fermer: () => void }) {
  const router = useRouter()
  const [enCours, demarrer] = React.useTransition()
  if (!demande) return null
  const { type, m } = demande
  const textes = {
    retirer: {
      titre: m.moi ? "Quitter l'école ?" : m.statut === "invite" ? "Annuler l'invitation ?" : `Retirer ${m.nom} ?`,
      desc: m.moi ? "Vous n'aurez plus accès à cette école." : m.statut === "invite" ? "Le lien envoyé ne fonctionnera plus." : "Cette personne n'aura plus accès à l'école. Ce qu'elle a fait reste dans l'historique.",
      bouton: m.moi ? "Quitter" : m.statut === "invite" ? "Annuler l'invitation" : "Retirer",
    },
    admin: { titre: `Nommer ${m.nom} administrateur ?`, desc: "Cette personne aura tous les droits, Paramètres compris. 2 administrateurs maximum.", bouton: "Nommer administrateur" },
    transferer: {
      titre: `Transférer votre rôle à ${m.nom} ?`,
      desc: admins >= 2 ? "Vous redevenez membre, avec tous les modules en « Voir et modifier »." : "Cette personne devient administrateur. Vous redevenez membre, avec tous les modules en « Voir et modifier ».",
      bouton: "Transférer",
    },
  }[type]
  return (
    <AlertDialog open onOpenChange={(o) => !o && fermer()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{textes.titre}</AlertDialogTitle>
          <AlertDialogDescription>{textes.desc}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          <AlertDialogAction
            variant={type === "retirer" ? "destructive" : "default"}
            disabled={enCours}
            onClick={() =>
              demarrer(async () => {
                const r = type === "retirer" ? await retirerMembre(slug, m.id) : await transfererAdministration(slug, m.id, type === "transferer")
                toast.add({ title: r.message ?? (r.ok ? "C'est fait." : "L'action a échoué."), type: r.ok ? "success" : "error" })
                fermer()
                if (r.ok && (type === "transferer" || (type === "retirer" && m.moi))) router.push("/")
                else router.refresh()
              })
            }
          >
            {enCours && <Spinner data-icon="inline-start" />}
            {textes.bouton}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
