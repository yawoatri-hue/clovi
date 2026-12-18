"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  BellIcon,
  CalendarRangeIcon,
  ChartColumnIcon,
  CircleUserRoundIcon,
  CreditCardIcon,
  GemIcon,
  HelpCircleIcon,
  HouseIcon,
  LandmarkIcon,
  LogOutIcon,
  MessageCircleIcon,
  MessageSquareTextIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  ReceiptTextIcon,
  RepeatIcon,
  SchoolIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  AlarmClockIcon,
  TagsIcon,
  UserIcon,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/produit/logo"
import { IconeEleve } from "@/components/produit/icones"
import { clientNavigateur } from "@/lib/supabase/navigateur"
import { initiales } from "@/lib/format"
import { VERSION_APPLI } from "@/lib/constantes"
import { cn } from "@/lib/utils"

type Icone = LucideIcon | React.ComponentType<React.SVGProps<SVGSVGElement>>

// Les icônes sont choisies ici, côté navigateur, d'après la clé (un composant ne passe pas du serveur au navigateur).
export type EntreeMenu = { cle: string; libelle: string; href: string; compteur?: number }
export type SectionParametres = { cle: string; libelle: string; href: string }

export const ICONES_MODULES: Record<string, Icone> = {
  accueil: HouseIcon,
  eleves: IconeEleve,
  frais: TagsIcon,
  paiements: CreditCardIcon,
  relances: MessageCircleIcon,
  recus: ReceiptTextIcon,
  rapports: ChartColumnIcon,
}

// Menu de l'espace d'administration (lot 4)
const ICONES_ADMIN: Record<string, Icone> = {}

export const ICONES_PARAMETRES: Record<string, Icone> = {
  profil: CircleUserRoundIcon,
  ecole: SchoolIcon,
  membres: ShieldCheckIcon,
  relances: AlarmClockIcon,
  modeles: MessageSquareTextIcon,
  paiement: LandmarkIcon,
  annee: CalendarRangeIcon,
  abonnement: GemIcon,
}

function IconeModule({ cle }: { cle: string }) {
  const I = ICONES_MODULES[cle] ?? ICONES_ADMIN[cle] ?? HouseIcon
  return <I />
}

function IconeParametre({ cle }: { cle: string }) {
  const I = ICONES_PARAMETRES[cle] ?? SchoolIcon
  return <I />
}

export type Notification = { id: string; titre: string; lien: string; quand: string; lue: boolean }

type Props = {
  variante?: "ecole" | "admin"
  base: string // « /les-etoiles » ou « /admin »
  menu: EntreeMenu[]
  parametres?: { href: string; sections: SectionParametres[]; titre: string; sousTitre?: string; logo?: string | null; nomCourt?: string } | null
  personne: { nom: string; email: string; photo?: string | null }
  plusieursEcoles?: boolean
  notifications?: Notification[]
  bandeau?: React.ReactNode
  children: React.ReactNode
}

const CLE_REDUIT = "clovi-menu-reduit"
const EVT_REDUIT = "clovi-menu-reduit"
function abonnerReduit(rappel: () => void) {
  window.addEventListener(EVT_REDUIT, rappel)
  window.addEventListener("storage", rappel)
  return () => {
    window.removeEventListener(EVT_REDUIT, rappel)
    window.removeEventListener("storage", rappel)
  }
}

export function Coquille({ variante = "ecole", base, menu, parametres, personne, plusieursEcoles, notifications = [], bandeau, children }: Props) {
  const chemin = usePathname()
  const router = useRouter()
  const reduit = React.useSyncExternalStore(abonnerReduit, () => localStorage.getItem(CLE_REDUIT) === "1", () => false)
  const [recherche, setRecherche] = React.useState(false)
  const basculer = () => {
    localStorage.setItem(CLE_REDUIT, reduit ? "0" : "1")
    window.dispatchEvent(new Event(EVT_REDUIT))
  }
  React.useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setRecherche(true)
      }
    }
    window.addEventListener("keydown", touche)
    return () => window.removeEventListener("keydown", touche)
  }, [])

  const dansParametres = !!parametres && chemin.startsWith(parametres.href)
  const mini = reduit || dansParametres
  const largeur = dansParametres ? "17rem" : mini ? "3.25rem" : "13.5rem"

  const seDeconnecter = async () => {
    await clientNavigateur().auth.signOut()
    router.replace("/connexion")
    router.refresh()
  }

  const principal = (
    <MenuPrincipal
      base={base}
      menu={menu}
      parametresHref={parametres?.href}
      chemin={chemin}
      mini={mini}
      reduitManuel={reduit && !dansParametres}
      peutReduire={!dansParametres}
      basculer={basculer}
      ouvrirRecherche={() => setRecherche(true)}
      variante={variante}
      personne={personne}
      plusieursEcoles={plusieursEcoles}
      notifications={notifications}
      seDeconnecter={seDeconnecter}
    />
  )

  return (
    <SidebarProvider
      className={cn("coquille h-svh min-h-0 overflow-hidden bg-sidebar", variante === "admin" && "coquille-admin")}
      style={{ "--sidebar-width": largeur } as React.CSSProperties}
    >
      <Sidebar collapsible="none" className="h-svh border-none">
        {dansParametres && parametres ? (
          <div className="flex min-h-0 flex-1">
            <div className="flex w-13 shrink-0 flex-col border-r">{principal}</div>
            <div className="flex min-w-0 flex-1 flex-col">
              <SidebarHeader>
                <div className="px-2 py-1.5 text-base font-semibold">Paramètres</div>
                <div className="flex items-center gap-2 px-2 pt-2">
                  <Avatar className="rounded-md after:rounded-md">
                    {parametres.logo && <AvatarImage src={parametres.logo} alt="" className="rounded-md" />}
                    <AvatarFallback className="rounded-md bg-warning/15 text-warning">{initiales(parametres.nomCourt ?? parametres.titre)}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate text-sm font-medium">{parametres.nomCourt ?? parametres.titre}</span>
                    {parametres.sousTitre && <span className="truncate text-xs text-muted-foreground">{parametres.sousTitre}</span>}
                  </span>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupContent>
                    <SidebarMenu aria-label="Sections des paramètres">
                      {parametres.sections.map((s) => (
                        <SidebarMenuItem key={s.cle}>
                          <SidebarMenuButton isActive={chemin === s.href} render={<Link href={s.href} />}>
                            <IconeParametre cle={s.cle} />
                            <span>{s.libelle}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>
            </div>
          </div>
        ) : (
          principal
        )}
      </Sidebar>
      <div className="flex h-svh min-w-0 flex-1 flex-col py-2 pr-2">
        <div id="panneau" className="panneau relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain rounded-xl border bg-background">
          {bandeau}
          {children}
        </div>
      </div>
      <RechercheGlobale ouverte={recherche} fermer={() => setRecherche(false)} menu={menu} parametres={parametres?.sections ?? []} />
    </SidebarProvider>
  )
}

function MenuPrincipal({
  menu,
  parametresHref,
  chemin,
  mini,
  reduitManuel,
  peutReduire,
  basculer,
  ouvrirRecherche,
  variante,
  personne,
  plusieursEcoles,
  notifications,
  seDeconnecter,
  base,
}: {
  menu: EntreeMenu[]
  parametresHref?: string
  chemin: string
  mini: boolean
  reduitManuel: boolean
  peutReduire: boolean
  basculer: () => void
  ouvrirRecherche: () => void
  variante: "ecole" | "admin"
  personne: Props["personne"]
  plusieursEcoles?: boolean
  notifications: Notification[]
  seDeconnecter: () => void
  base: string
}) {
  const nonLues = notifications.filter((n) => !n.lue).length
  return (
    <>
      <SidebarHeader className={cn(mini && "items-center")}>
        {mini ? (
          <>
            <Logo icone inverse={variante === "admin"} className="py-1" />
            {reduitManuel && (
              <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label="Agrandir le menu" onClick={basculer}>
                <PanelLeftOpenIcon />
              </Button>
            )}
            <Button variant="ghost" size="icon" aria-label="Rechercher" onClick={ouvrirRecherche}>
              <SearchIcon />
            </Button>
          </>
        ) : (
          <>
            <div className="flex items-center">
              <Logo inverse={variante === "admin"} />
              {peutReduire && (
                <Button variant="ghost" size="icon-sm" className="ml-auto text-muted-foreground" aria-label="Réduire le menu" onClick={basculer}>
                  <PanelLeftCloseIcon />
                </Button>
              )}
            </div>
            <InputGroup className="recherche-menu" onClick={ouvrirRecherche}>
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput placeholder="Rechercher" readOnly aria-label="Rechercher" onFocus={(e) => e.currentTarget.blur()} />
              <InputGroupAddon align="inline-end">
                <Kbd>Ctrl K</Kbd>
              </InputGroupAddon>
            </InputGroup>
          </>
        )}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu aria-label="Menu principal">
              {menu.map((m) => (
                <SidebarMenuItem key={m.cle} className="relative">
                  <SidebarMenuButton
                    isActive={chemin === m.href || chemin.startsWith(m.href + "/")}
                    tooltip={mini ? { children: m.libelle, side: "right" } : undefined}
                    className={cn(mini && "justify-center")}
                    render={<Link href={m.href} aria-label={mini ? m.libelle : undefined} />}
                  >
                    <IconeModule cle={m.cle} />
                    {!mini && <span>{m.libelle}</span>}
                  </SidebarMenuButton>
                  {!!m.compteur && !mini && <SidebarMenuBadge className="top-1 rounded-full bg-foreground/10 px-1.5 text-foreground">{m.compteur}</SidebarMenuBadge>}
                  {!!m.compteur && mini && <span className="absolute top-1 right-1 size-2 rounded-full bg-primary" />}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className={cn(mini && "items-center")}>
        {parametresHref && (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={chemin.startsWith(parametresHref)}
                tooltip={mini ? { children: "Paramètres", side: "right" } : undefined}
                className={cn(mini && "justify-center")}
                render={<Link href={`${parametresHref}/${variante === "admin" ? "entreprise" : "ecole"}`} aria-label={mini ? "Paramètres" : undefined} />}
              >
                <SettingsIcon />
                {!mini && <span>Paramètres</span>}
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
        <div className={cn("flex items-center gap-1", mini ? "flex-col" : "px-1 py-0.5")}>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" className={cn("h-8 min-w-0 gap-2 px-1.5", !mini && "flex-1 justify-start")} aria-label="Menu du profil" />
              }
            >
              <Avatar className="size-6">
                {personne.photo && <AvatarImage src={personne.photo} alt="" />}
                <AvatarFallback className="bg-primary text-[10px] text-primary-foreground">{initiales(personne.nom)}</AvatarFallback>
              </Avatar>
              {!mini && <span className="min-w-0 flex-1 truncate text-left text-[13px] font-medium">{personne.nom}</span>}
            </DropdownMenuTrigger>
            <DropdownMenuContent side={mini ? "right" : "top"} align="start" className="w-60">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="flex flex-col text-foreground">
                  <span className="text-sm font-medium">{personne.nom}</span>
                  <span className="text-xs font-normal text-muted-foreground">{personne.email}</span>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem render={<Link href={variante === "admin" ? `${base}/profil` : `${base}/parametres/profil`} />}>
                  <UserIcon />
                  Mon profil
                </DropdownMenuItem>
                {plusieursEcoles && (
                  <DropdownMenuItem render={<Link href={`/ecoles?depuis=${encodeURIComponent(chemin)}`} />}>
                    <RepeatIcon />
                    Changer d&apos;école
                  </DropdownMenuItem>
                )}
                {variante === "ecole" && (
                  <DropdownMenuItem render={<Link href={`${base}/aide`} />}>
                    <HelpCircleIcon />
                    Aide
                  </DropdownMenuItem>
                )}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem variant="destructive" onClick={seDeconnecter}>
                  <LogOutIcon />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-xs">Version {VERSION_APPLI}</DropdownMenuLabel>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Notifications" className="relative" />}>
              <BellIcon />
              {nonLues > 0 && <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" />}
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="end" className="w-96">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-sm text-foreground">Notifications</DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {notifications.length === 0 ? (
                  <DropdownMenuLabel className="py-6 text-center text-sm font-normal">Aucune notification pour l&apos;instant.</DropdownMenuLabel>
                ) : (
                  notifications.map((n) => (
                    <DropdownMenuItem key={n.id} className="items-start gap-3 py-2" render={<Link href={n.lien} />}>
                      <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", n.lue ? "bg-transparent" : "bg-primary")} />
                      <span className="flex flex-col gap-0.5">
                        <span className="font-medium">{n.titre}</span>
                        <span className="text-xs text-muted-foreground">{n.quand}</span>
                      </span>
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>
    </>
  )
}

/** Fenêtre de recherche (Ctrl K). Au lot 1 : les pages ; élèves, parents, paiements… arrivent avec leurs modules. */
function RechercheGlobale({ ouverte, fermer, menu, parametres }: { ouverte: boolean; fermer: () => void; menu: EntreeMenu[]; parametres: SectionParametres[] }) {
  const router = useRouter()
  const aller = (href: string) => {
    fermer()
    router.push(href)
  }
  return (
    <CommandDialog open={ouverte} onOpenChange={(o) => !o && fermer()} title="Rechercher" description="Rechercher une page">
      <Command>
      <CommandInput placeholder="Rechercher" />
      <CommandList>
        <CommandEmpty>Aucun résultat.</CommandEmpty>
        <CommandGroup heading="Pages">
          {menu.map((m) => (
            <CommandItem key={m.cle} value={m.libelle} onSelect={() => aller(m.href)}>
              <IconeModule cle={m.cle} />
              {m.libelle}
            </CommandItem>
          ))}
          {parametres.map((s) => (
            <CommandItem key={s.cle} value={`Paramètres ${s.libelle}`} onSelect={() => aller(s.href)}>
              <IconeParametre cle={s.cle} />
              Paramètres : {s.libelle}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
      </Command>
    </CommandDialog>
  )
}
