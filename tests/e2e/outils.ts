import { expect, type Page } from "@playwright/test"

export const MDP_DEMO = "Etoiles2026!"
export const AFI = "afi.koffi@lesetoiles.tg"
export const ESI = "esi.lawson@lesetoiles.tg"
export const MAILPIT = "http://127.0.0.1:54324"

export async function connecter(page: Page, email: string, motDePasse = MDP_DEMO) {
  await page.goto("/connexion")
  await page.getByLabel("E-mail").fill(email)
  await page.getByLabel("Mot de passe").fill(motDePasse)
  await page.getByRole("button", { name: "Se connecter" }).click()
  await expect(page).toHaveURL(/\/accueil$/)
}

/** Dernier e-mail reçu par une adresse dans la boîte de test (Mailpit). */
export async function dernierEmail(destinataire: string, depuis: number) {
  for (let i = 0; i < 30; i++) {
    const r = await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${destinataire}"`)}`)
    const j = (await r.json()) as { messages: { ID: string; Created: string }[] }
    const m = j.messages.find((x) => new Date(x.Created).getTime() >= depuis - 2000)
    if (m) {
      const d = (await (await fetch(`${MAILPIT}/api/v1/message/${m.ID}`)).json()) as { HTML: string; Text: string; Subject: string }
      return d
    }
    await new Promise((ok) => setTimeout(ok, 500))
  }
  throw new Error(`Aucun e-mail pour ${destinataire}`)
}

export function lienDans(texte: string) {
  const m = texte.match(/https?:\/\/[^\s"'<>]+/g) ?? []
  return m.map((u) => u.replace(/&amp;/g, "&"))
}
