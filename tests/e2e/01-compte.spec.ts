import { expect, test } from "@playwright/test"

import { AFI, connecter, dernierEmail, lienDans } from "./outils"

test("se connecter avec un mauvais mot de passe affiche une erreur", async ({ page }) => {
  await page.goto("/connexion")
  await page.getByLabel("E-mail").fill(AFI)
  await page.getByLabel("Mot de passe").fill("faux-mot-de-passe")
  await page.getByRole("button", { name: "Se connecter" }).click()
  await expect(page.getByText("E-mail ou mot de passe incorrect.")).toBeVisible()
})

test("se connecter mène à l'accueil de l'école", async ({ page }) => {
  await connecter(page, AFI)
  await expect(page.getByRole("heading", { name: /Bonjour Afi/ })).toBeVisible()
  await expect(page.locator("[data-slot=sidebar]").getByRole("link", { name: "Élèves" })).toBeVisible()
})

test("créer un compte école", async ({ page }) => {
  const email = `test.${Date.now()}@exemple.tg`
  await page.goto("/inscription")
  await page.getByRole("button", { name: "Créer mon école" }).click()
  await expect(page.getByText("Obligatoire.").first()).toBeVisible()
  await page.getByLabel("Nom de l'école").fill("Collège Saint Michel")
  await page.getByLabel("Prénom").fill("Ama")
  await page.getByLabel("Nom", { exact: true }).fill("Dossou")
  await page.getByLabel("E-mail").fill(email)
  await page.getByLabel("Mot de passe").fill("Michel2026!")
  await page.getByRole("button", { name: "Créer mon école" }).click()
  await expect(page).toHaveURL(/\/saint-michel[-0-9a-z]*\/accueil$/)
  await expect(page.getByRole("heading", { name: /Bonjour Ama/ })).toBeVisible()
})

test("mot de passe oublié puis nouveau mot de passe", async ({ page }) => {
  const email = `oubli.${Date.now()}@exemple.tg`
  // Compte jetable pour ne pas changer le mot de passe de la démo
  await page.goto("/inscription")
  await page.getByLabel("Nom de l'école").fill("École Oubli")
  await page.getByLabel("Prénom").fill("Kofi")
  await page.getByLabel("Nom", { exact: true }).fill("Agbo")
  await page.getByLabel("E-mail").fill(email)
  await page.getByLabel("Mot de passe").fill("Ancien2026!")
  await page.getByRole("button", { name: "Créer mon école" }).click()
  await expect(page).toHaveURL(/\/accueil$/)
  await page.context().clearCookies()

  const depuis = Date.now()
  await page.goto("/mot-de-passe-oublie")
  await page.getByLabel("E-mail").fill(email)
  await page.getByRole("button", { name: "Envoyer le lien" }).click()
  await expect(page.getByText("Vérifiez votre boîte e-mail")).toBeVisible()

  const mail = await dernierEmail(email, depuis)
  const lien = lienDans(mail.HTML || mail.Text).find((u) => u.includes("verify") || u.includes("confirmer"))
  expect(lien).toBeTruthy()
  await page.goto(lien!)
  await expect(page).toHaveURL(/\/reinitialiser$/)
  await page.getByLabel("Nouveau mot de passe").fill("Nouveau2026!")
  await page.getByLabel("Confirmer le mot de passe").fill("Nouveau2026!")
  await page.getByRole("button", { name: "Enregistrer et me connecter" }).click()
  await expect(page).toHaveURL(/\/accueil$/)

  await page.context().clearCookies()
  await connecter(page, email, "Nouveau2026!")
})

test("accepter une invitation", async ({ page }) => {
  await page.goto("/invitation/demo-invitation-yao")
  await expect(page.getByText("Rejoindre Groupe scolaire Les Étoiles")).toBeVisible()
  await expect(page.getByText("Reçus")).toBeVisible()
  await page.getByLabel("Nom complet").fill("Yao Mensah")
  await page.getByLabel("Mot de passe").fill("Yao2026!!")
  await page.getByRole("button", { name: "Rejoindre l'école" }).click()
  await expect(page).toHaveURL(/\/les-etoiles\/accueil$/)
  // Yao n'a que Reçus (voir) : pas d'Élèves dans le menu
  const menu = page.locator("[data-slot=sidebar]")
  await expect(menu.getByRole("link", { name: "Reçus" })).toBeVisible()
  await expect(menu.getByRole("link", { name: "Élèves" })).toHaveCount(0)
})
