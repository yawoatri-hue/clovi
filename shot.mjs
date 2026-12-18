import { chromium } from "@playwright/test"
const [,, email, mdp, ...chemins] = process.argv
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" })
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, locale: "fr-FR" })
p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log("CONSOLE", m.text().slice(0, 400)) })
p.on("pageerror", (e) => console.log("PAGEERR", e.message.slice(0, 400)))
if (email) {
  await p.goto("http://localhost:3000/connexion")
  await p.getByLabel("E-mail").fill(email)
  await p.getByLabel("Mot de passe").fill(mdp)
  await p.getByRole("button", { name: "Se connecter" }).click()
  await p.waitForURL(/accueil/)
}
for (const c of chemins) {
  const [chemin, plein] = c.split("#")
  await p.goto("http://localhost:3000" + chemin)
  await p.waitForTimeout(1500)
  const n = chemin.replace(/[^a-z0-9]+/gi, "_")
  await p.screenshot({ path: `/tmp/shots/${n}.png`, fullPage: false })
  if (plein) {
    const h = await p.evaluate(() => document.getElementById("panneau")?.scrollHeight ?? 900)
    await p.setViewportSize({ width: 1440, height: Math.min(h + 40, 3000) })
    await p.waitForTimeout(400)
    await p.screenshot({ path: `/tmp/shots/${n}_plein.png` })
    await p.setViewportSize({ width: 1440, height: 900 })
  }
  console.log("ok", c, p.url())
}
await b.close()
