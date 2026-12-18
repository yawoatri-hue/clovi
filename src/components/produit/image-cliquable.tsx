"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CameraIcon, UploadIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { AideChamp } from "@/components/produit/aide-champ"
import { cn } from "@/lib/utils"

const ACCEPTES = ["image/png", "image/jpeg", "image/webp"]

/**
 * Photo de profil ou logo : clic sur le rond (ou le carré) pour choisir une image.
 * Contrôle rapide dans le navigateur, puis vérification réelle et ré-encodage par le serveur (§9.2).
 */
export function ImageCliquable({
  url,
  initiales,
  carre = false,
  ton = "bg-primary text-primary-foreground",
  libelle,
  cible,
  ecoleId,
  desactive = false,
}: {
  url: string | null
  initiales: string
  carre?: boolean
  ton?: string
  libelle: string
  cible: "logo" | "photo"
  ecoleId?: string
  desactive?: boolean
}) {
  const router = useRouter()
  const entree = React.useRef<HTMLInputElement>(null)
  const [apercu, setApercu] = React.useState<string | null>(url)
  const [urlPrec, setUrlPrec] = React.useState(url)
  if (url !== urlPrec) {
    setUrlPrec(url)
    setApercu(url)
  }
  const [erreur, setErreur] = React.useState<string | null>(null)
  const [enCours, setEnCours] = React.useState(false)

  const adresse = `/api/images?cible=${cible}${ecoleId ? `&ecole=${ecoleId}` : ""}`
  const arrondi = carre ? "rounded-xl" : "rounded-full"

  async function choisir(f?: File) {
    if (!f) return
    if (!ACCEPTES.includes(f.type)) return setErreur("Format non accepté : PNG, JPG ou WEBP.")
    if (f.size > 2 * 1024 * 1024) return setErreur("Image trop lourde : 2 Mo maximum.")
    setErreur(null)
    setEnCours(true)
    const fd = new FormData()
    fd.append("fichier", f)
    const r = await fetch(adresse, { method: "POST", body: fd }).catch(() => null)
    const j = r ? await r.json().catch(() => ({})) : {}
    setEnCours(false)
    if (!r?.ok) return setErreur(j.erreur ?? "L'envoi a échoué. Réessayez.")
    setApercu(j.url)
    router.refresh()
  }

  async function retirer() {
    setEnCours(true)
    const r = await fetch(adresse, { method: "DELETE" }).catch(() => null)
    setEnCours(false)
    if (!r?.ok) return setErreur("La suppression a échoué. Réessayez.")
    setApercu(null)
    router.refresh()
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={libelle}
          disabled={desactive || enCours}
          onClick={() => entree.current?.click()}
          className={cn("group relative size-16 shrink-0 cursor-pointer disabled:cursor-default", arrondi)}
        >
          <Avatar className={cn("size-16", arrondi)}>
            {apercu && <AvatarImage src={apercu} alt="" className={cn("object-cover", arrondi)} />}
            <AvatarFallback className={cn("text-lg font-semibold", arrondi, ton)}>{initiales}</AvatarFallback>
          </Avatar>
          {!desactive && (
            <>
              <span className={cn("absolute inset-0 flex items-center justify-center bg-foreground/45 text-background opacity-0 transition group-hover:opacity-100", arrondi)}>
                {enCours ? <Spinner /> : <CameraIcon className="size-5" />}
              </span>
              <span className="absolute -right-1 -bottom-1 flex size-6 items-center justify-center rounded-full border-2 border-background bg-foreground text-background">
                <CameraIcon className="size-3" />
              </span>
            </>
          )}
        </button>
        {!desactive && (
          <>
            <Button type="button" variant="outline" disabled={enCours} onClick={() => entree.current?.click()}>
              {enCours ? <Spinner data-icon="inline-start" /> : <UploadIcon data-icon="inline-start" />}
              {libelle}
            </Button>
            {apercu && (
              <Button type="button" variant="ghost" disabled={enCours} onClick={retirer}>
                Retirer
              </Button>
            )}
          </>
        )}
        <input
          ref={entree}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
          onInput={(e) => e.stopPropagation()}
          onChange={(e) => {
            e.stopPropagation() // envoi immédiat : ne compte pas comme une modification du formulaire
            choisir(e.target.files?.[0])
            e.target.value = ""
          }}
        />
      </div>
      <AideChamp erreur={!!erreur}>{erreur ?? `PNG, JPG ou WEBP, 2 Mo maximum.${carre ? " Image carrée conseillée." : ""}`}</AideChamp>
    </div>
  )
}
