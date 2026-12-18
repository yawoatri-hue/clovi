import { readFileSync } from "node:fs"
import { expect, test } from "@playwright/test"
import sharp from "sharp"

import { AFI, ESI, connecter, dernierEmail, lienDans } from "./outils"

test.describe.configure({ mode: "serial" })

test("inviter un membre : e-mail, acceptation, il ne voit que ses modules", async ({ page, browser }) => {
  const email = `invite.${Date.now()}@exemple.tg`
  await connecter(page, AFI)
  await page.goto("/les-etoiles/parametres/membres")
  await page.getByRole("button", { name: "Inviter un membre" }).click()
  const fenetre = page.getByRole("dialog", { name: "Inviter un membre" })
  await expect(fenetre.getByText("Rapports")).toBeVisible()
  // Tout fermer sauf Frais en « Voir et modifier »
  for (const m of ["Accueil", "Élèves", "Paiements", "Relances", "Reçus", "Rapports"]) {
    await fenetre.getByRole("group", { name: `Accès à ${m}` }).getByRole("button", { name: "Aucun" }).click()
  }
  await fenetre.getByRole("group", { name: "Accès à Frais" }).getByRole("button", { name: "Voir et modifier" }).click()
  await fenetre.getByLabel("E-mail").fill(email)
  const depuis = Date.now()
  await fenetre.getByRole("button", { name: "Inviter" }).click()
  await expect(page.getByText(`Invitation envoyée à ${email}.`)).toBeVisible()
  await expect(page.getByRole("row", { name: new RegExp(email) })).toContainText("Invité")

  const mail = await dernierEmail(email, depuis)
  expect(mail.Subject).toContain("vous invite à rejoindre")
  const lien = lienDans(mail.Text).find((u) => u.includes("/invitation/"))!
  const autre = await browser.newPage()
  await autre.goto(lien)
  await expect(autre.getByText("Frais")).toBeVisible()
  await autre.getByLabel("Nom complet").fill("Ama Invitée")
  await autre.getByLabel("Mot de passe").fill("Invite2026!")
  await autre.getByRole("button", { name: "Rejoindre l'école" }).click()
  await expect(autre).toHaveURL(/\/les-etoiles\/accueil$/)
  const menu = autre.locator("[data-slot=sidebar]")
  await expect(menu.getByRole("link", { name: "Frais" })).toBeVisible()
  for (const m of ["Élèves", "Paiements", "Relances", "Reçus", "Rapports"]) await expect(menu.getByRole("link", { name: m })).toHaveCount(0)
  // Paramètres : seulement Mon profil
  await autre.goto("/les-etoiles/parametres/ecole")
  await expect(autre.getByText("Page introuvable")).toBeVisible()
  await autre.close()

  await page.reload()
  await expect(page.getByRole("row", { name: /Ama Invitée/ })).toContainText("Actif")
})

test("un membre en « Voir » n'a ni module fermé ni Paramètres de l'école", async ({ page }) => {
  await connecter(page, ESI)
  const menu = page.locator("[data-slot=sidebar]")
  await expect(menu.getByRole("link", { name: "Accueil" })).toBeVisible()
  await expect(menu.getByRole("link", { name: "Élèves" })).toHaveCount(0)
  // l'accueil ne propose aucune action de mise en route
  await expect(page.getByRole("link", { name: "Importer les élèves" })).toHaveCount(0)
  await page.goto("/les-etoiles/parametres/membres")
  await expect(page.getByRole("button", { name: "Inviter un membre" })).toHaveCount(0)
  await page.goto("/les-etoiles/eleves")
  await expect(page.getByRole("heading", { name: "Élèves" })).toHaveCount(0)
})

test("une fausse image (SVG renommé en .png) et une page HTML sont refusées ; l'EXIF est retiré", async ({ page }) => {
  await connecter(page, AFI)
  await page.goto("/les-etoiles/parametres/profil")
  const champ = page.locator("input[type=file]")
  await champ.setInputFiles({ name: "logo.png", mimeType: "image/png", buffer: readFileSync("tests/e2e/fichiers/faux.png") })
  await expect(page.getByText("Format non accepté : PNG, JPG ou WEBP.")).toBeVisible()
  await champ.setInputFiles({ name: "photo.png", mimeType: "image/png", buffer: readFileSync("tests/e2e/fichiers/page.png") })
  await expect(page.getByText("Format non accepté : PNG, JPG ou WEBP.")).toBeVisible()

  const reponse = page.waitForResponse((r) => r.url().includes("/api/images") && r.request().method() === "POST")
  await champ.setInputFiles({ name: "photo.jpg", mimeType: "image/jpeg", buffer: readFileSync("tests/e2e/fichiers/photo-exif.jpg") })
  const r = await reponse
  expect(r.status()).toBe(200)
  const { url } = (await r.json()) as { url: string }
  expect(url).toMatch(/\/images-publiques\/profils\/[0-9a-f-]+\/[0-9a-f]{32}\.webp$/)
  const octets = Buffer.from(await (await fetch(url)).arrayBuffer())
  const meta = await sharp(octets).metadata()
  expect(meta.format).toBe("webp")
  expect(meta.exif).toBeUndefined()
  expect(Math.max(meta.width!, meta.height!)).toBeLessThanOrEqual(512)
  await page.getByRole("button", { name: "Retirer" }).click()
})

test("passer le 2e rappel de 3 à 2 jours affiche J-2 partout", async ({ page }) => {
  await connecter(page, AFI)
  await page.goto("/les-etoiles/parametres/relances")
  const jours = page.getByLabel("Nombre de jours du 2e rappel")
  await jours.fill("2")
  await jours.blur()
  await expect(page.getByText("J-2", { exact: true })).toBeVisible()
  await page.reload()
  await expect(page.getByText("J-2", { exact: true })).toBeVisible()
  await expect(page.getByText("J-3", { exact: true })).toHaveCount(0)
  await page.goto("/les-etoiles/parametres/modeles?rappel=2")
  await expect(page.getByText("J-2", { exact: true }).first()).toBeVisible()
  await expect(page.getByText("2 jours avant l'échéance, à 08:00", { exact: false })).toBeVisible()
  // remettre la valeur de départ
  await page.goto("/les-etoiles/parametres/relances")
  await page.getByLabel("Nombre de jours du 2e rappel").fill("3")
  await page.getByLabel("Nombre de jours du 2e rappel").blur()
  await expect(page.getByText("J-3", { exact: true })).toBeVisible()
})

test("choisir une version change l'aperçu, qui montre le gras", async ({ page }) => {
  await connecter(page, AFI)
  await page.goto("/les-etoiles/parametres/modeles?rappel=1")
  const apercu = page.getByText("Aperçu chez le parent").locator("xpath=ancestor::*[@data-slot='card'][1]")
  await expect(apercu.locator("strong").first()).toHaveText(/FCFA/)
  const avant = await apercu.innerText()
  await page.getByRole("radio", { name: /Version 3/ }).click()
  await expect(page.getByRole("radio", { name: /Version 3/ })).toHaveAttribute("aria-checked", "true")
  await expect.poll(() => apercu.innerText()).not.toBe(avant)
  await page.reload()
  await expect(page.getByRole("radio", { name: /Version 3/ })).toHaveAttribute("aria-checked", "true")
  await page.getByRole("radio", { name: /Version 1/ }).click()
})

test("modifier l'école, un champ obligatoire vide bloque, et « Abandonner les modifications ? »", async ({ page }) => {
  await connecter(page, AFI)
  await page.goto("/les-etoiles/parametres/ecole")
  await page.getByLabel("Fonction").fill("")
  await page.getByRole("button", { name: "Enregistrer" }).click()
  await expect(page.getByText("Obligatoire.")).toBeVisible()
  await page.getByLabel("Fonction").fill("Économe principal")
  await page.getByRole("button", { name: "Enregistrer" }).click()
  await expect(page.getByText("Modifications enregistrées.")).toBeVisible()
  await page.reload()
  await expect(page.getByLabel("Fonction")).toHaveValue("Économe principal")
  // quitter avec une modification en cours
  await page.getByLabel("Fonction").fill("Économe")
  await page.locator("[data-slot=sidebar]").getByRole("link", { name: "Relances" }).first().click()
  await expect(page.getByRole("alertdialog", { name: "Abandonner les modifications ?" })).toBeVisible()
  await page.getByRole("button", { name: "Continuer la saisie" }).click()
  await page.getByRole("button", { name: "Enregistrer" }).click()
  await expect(page.getByText("Modifications enregistrées.")).toBeVisible()
})

test("numéro de reçu : impossible de revenir sous le dernier utilisé", async ({ page }) => {
  await connecter(page, AFI)
  await page.goto("/les-etoiles/parametres/paiement")
  await page.getByLabel("Prochain numéro").fill("100")
  await page.getByRole("button", { name: "Enregistrer" }).click()
  await expect(page.getByText("Le dernier reçu porte le n° 142 : choisissez 143 ou plus.")).toBeVisible()
})
