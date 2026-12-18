// Droits dans la base (RLS) : isolation entre écoles, rôles, journal immuable (spec §5.2).
// Nécessite Supabase local démarré et la démo chargée (`pnpm exec supabase db reset`).
import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { beforeAll, describe, expect, it } from "vitest"

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://127.0.0.1:54321"
// Clés lues dans .env.local (valeurs de `pnpm exec supabase status`), jamais écrites dans le code.
const PUBLIQUE = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? ""
const SECRETE = process.env.SUPABASE_SECRET_KEY ?? ""
if (!PUBLIQUE || !SECRETE) throw new Error("Renseignez NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY et SUPABASE_SECRET_KEY dans .env.local.")
const ETOILES = "22222222-0000-4000-a000-000000000001"
const MDP = "Etoiles2026!"

const admin = createClient(URL, SECRETE, { auth: { persistSession: false } })

async function client(email: string, motDePasse = MDP) {
  const c = createClient(URL, PUBLIQUE, { auth: { persistSession: false } })
  const { error } = await c.auth.signInWithPassword({ email, password: motDePasse })
  if (error) throw error
  return c
}

let afi: SupabaseClient, esi: SupabaseClient, autre: SupabaseClient
let autreEcole: string

beforeAll(async () => {
  afi = await client("afi.koffi@lesetoiles.tg")
  esi = await client("esi.lawson@lesetoiles.tg")
  // Une seconde école, d'une autre personne
  const email = `autre.${Date.now()}@exemple.tg`
  await admin.auth.admin.createUser({ email, password: "Autre2026!!", email_confirm: true, user_metadata: { prenom: "Kodjo", nom: "Autre" } })
  autre = await client(email, "Autre2026!!")
  const { data, error } = await autre.rpc("creer_ecole", { p_nom: "École Voisine", p_pays: "BJ" })
  if (error) throw error
  autreEcole = data[0].id
})

describe("isolation entre écoles", () => {
  it("une école ne voit pas les données d'une autre", async () => {
    expect((await autre.from("ecoles").select("id").eq("id", ETOILES)).data).toEqual([])
    expect((await autre.from("classes").select("id").eq("ecole_id", ETOILES)).data).toEqual([])
    expect((await autre.from("membres").select("id").eq("ecole_id", ETOILES)).data).toEqual([])
    expect((await autre.from("rappels").select("id").eq("ecole_id", ETOILES)).data).toEqual([])
    expect((await afi.from("ecoles").select("id").eq("id", autreEcole)).data).toEqual([])
  })

  it("une école ne peut pas modifier une autre", async () => {
    const { data } = await autre.from("ecoles").update({ nom: "Piratée" }).eq("id", ETOILES).select("id")
    expect(data).toEqual([])
    const ins = await autre.from("classes").insert({ ecole_id: ETOILES, annee_id: ETOILES, cycle_id: ETOILES, niveau: "X", nom: "X", ordre: 99 })
    expect(ins.error).not.toBeNull()
    const inv = await autre.rpc("inviter_membre", { p_ecole: ETOILES, p_email: "intrus@exemple.tg", p_acces: {}, p_jeton_hash: "x" })
    expect(inv.error?.message).toBe("Accès refusé.")
  })

  it("le journal de l'école n'est lisible que par son administration", async () => {
    expect((await autre.from("journal").select("id").eq("ecole_id", ETOILES)).data).toEqual([])
    expect((await esi.from("journal").select("id").eq("ecole_id", ETOILES)).data).toEqual([])
  })
})

describe("rôles dans l'école", () => {
  it("un membre ne modifie pas les Paramètres", async () => {
    const { data } = await esi.from("ecoles").update({ nom: "Changée" }).eq("id", ETOILES).select("id")
    expect(data).toEqual([])
    const r = await esi.from("rappels").update({ jours: 9 }).eq("ecole_id", ETOILES).select("id")
    expect(r.data).toEqual([])
    expect((await esi.rpc("regler_numero_recu", { p_ecole: ETOILES, p_prefixe: "X", p_prochain: 999 })).error?.message).toBe("Accès refusé.")
  })

  it("un membre ne voit pas le compte marchand ni les factures", async () => {
    expect((await esi.from("comptes_marchands").select("id").eq("ecole_id", ETOILES)).data).toEqual([])
    expect((await esi.from("factures").select("id").eq("ecole_id", ETOILES)).data).toEqual([])
    expect((await afi.from("comptes_marchands").select("identifiant_affiche").eq("ecole_id", ETOILES)).data?.length).toBe(1)
  })

  it("la clé API du compte marchand n'est lisible par personne côté client", async () => {
    const v = await afi.schema("vault" as "public").from("decrypted_secrets").select("*")
    expect(v.data ?? []).toEqual([])
  })

  it("2 administrateurs maximum", async () => {
    const { data: m } = await afi.from("membres").select("id, role").eq("ecole_id", ETOILES).eq("statut", "actif").eq("role", "membre")
    const premier = await afi.rpc("transferer_admin", { p_membre: m![0].id, p_quitter: false })
    expect(premier.error).toBeNull()
    const second = await afi.rpc("transferer_admin", { p_membre: m![1].id, p_quitter: false })
    expect(second.error?.message).toBe("2 administrateurs maximum.")
    // remettre comme avant
    await admin.from("membres").update({ role: "membre" }).eq("id", m![0].id)
  })

  it("le dernier administrateur ne peut pas partir", async () => {
    const { data: moi } = await autre.from("membres").select("id").eq("ecole_id", autreEcole).single()
    const r = await autre.rpc("retirer_membre", { p_membre: moi!.id })
    expect(r.error?.message).toBe("Transférez d'abord le rôle d'administrateur.")
  })
})

describe("règles fixes", () => {
  it("le journal ne se modifie ni ne s'efface, même avec la clé serveur", async () => {
    const { data: lignes } = await admin.from("journal").select("id").limit(1)
    expect(lignes?.length).toBe(1)
    const u = await admin.from("journal").update({ action: "falsifiee" }).eq("id", lignes![0].id)
    expect(u.error).not.toBeNull()
    const d = await admin.from("journal").delete().eq("id", lignes![0].id)
    expect(d.error).not.toBeNull()
  })

  it("les numéros se prennent seulement côté serveur", async () => {
    const r = await afi.rpc("prendre_numero", { p_ecole: ETOILES, p_type: "recu", p_annee: 2026 })
    expect(r.error).not.toBeNull()
  })

  it("une école compte toujours exactement 5 rappels", async () => {
    const ajout = await afi.from("rappels").insert({ ecole_id: ETOILES, ordre: 6, moment: "avant", jours: 1, heure: "08:00" })
    expect(ajout.error).not.toBeNull()
    const suppr = await afi.from("rappels").delete().eq("ecole_id", ETOILES).select("id")
    expect(suppr.data ?? []).toEqual([])
    expect((await afi.from("rappels").select("id").eq("ecole_id", ETOILES)).data?.length).toBe(5)
  })

  it("une invitation ne s'accepte qu'avec la bonne adresse", async () => {
    const anonyme = createClient(URL, PUBLIQUE, { auth: { persistSession: false } })
    const { createHash } = await import("node:crypto")
    const hash = createHash("sha256").update("demo-invitation-yao").digest("hex")
    const lu = await anonyme.rpc("lire_invitation", { p_jeton_hash: hash })
    expect(lu.data?.[0]?.email).toBe("yao.mensah@gmail.com")
    const r = await autre.rpc("accepter_invitation", { p_jeton_hash: hash })
    expect(r.error?.message).toMatch(/autre adresse e-mail|plus valable/)
  })
})
