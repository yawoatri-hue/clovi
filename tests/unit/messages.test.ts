import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { decouperBalises, listeBeneficiaires, LIMITE_CARACTERES, morceauxApercu, rendreMessage, type DonneesMessage } from "@/moteur/messages"

const s = (x: string) => x.replace(/\u202F/g, " ")

// Les 12 textes Clovi, lus dans le fichier qui remplit la base
const sql = readFileSync("supabase/seed/01_textes_clovi.sql", "utf8")
const TEXTES = [...sql.matchAll(/\('(\w+)', (\d), '([^']+)', E'((?:[^'\\]|\\.)*)'\)/g)].map((m) => ({
  moment: m[1], version: Number(m[2]), nom: m[3],
  texte: m[4].replace(/\\n/g, "\n").replace(/\\'/g, "'").replace(/\\\\/g, "\\"),
}))

const base: DonneesMessage = {
  civilite: "M.", nomPayeur: "Mensah",
  beneficiaires: [{ prenom: "Kossi", groupe: "CM2 A" }, { prenom: "Ama", groupe: "CE2" }],
  objets: ["la tranche 2 de scolarité"], montant: 292500, echeance: "15/12/2026", jours: 7,
  lienPaiement: "clovi.online/p/8KQ2abcdEFGH", emetteur: "Les Étoiles", contactEmetteur: "M. Amouzou (économe), +228 90 12 34 56",
  numeroRecu: "REC-2026-0142", lienRecu: "clovi.online/r/AbCdEfGhIjKlMnOpQrStUv", datePaiement: "13/01/2027",
}

describe("messages.ts (spec §8.5)", () => {
  it("les 12 textes sont lus", () => {
    expect(TEXTES).toHaveLength(12)
    expect(new Set(TEXTES.map((t) => t.moment))).toEqual(new Set(["avant", "jour_meme", "apres", "confirmation"]))
  })

  it("1 enfant, 3 enfants, 6 enfants", () => {
    expect(listeBeneficiaires([{ prenom: "Kossi", groupe: "CM2 A" }])).toBe("Kossi (CM2 A)")
    expect(listeBeneficiaires([{ prenom: "Kossi", groupe: "CM2 A" }, { prenom: "Ama", groupe: "CE2" }, { prenom: "Efua", groupe: "CP2" }])).toBe("Kossi (CM2 A), Ama (CE2) et Efua (CP2)")
    const six = ["Kossi", "Ama", "Efua", "Yao", "Akosua", "Kwame"].map((p) => ({ prenom: p, groupe: "CM2 A" }))
    expect(listeBeneficiaires(six)).toBe("Kossi, Ama, Efua et 3 autres enfants")
  })

  it("rendu avec gras sur le montant et la date, jamais sur le lien", () => {
    const t = TEXTES.find((x) => x.moment === "apres" && x.version === 1)!.texte
    const m = s(rendreMessage(t, base))
    expect(m).toContain("Bonjour M. Mensah,")
    expect(m).toContain("Kossi (CM2 A) et Ama (CE2)")
    expect(m).toContain("*292 500 FCFA*")
    expect(m).toContain("*15/12/2026*")
    expect(m).toContain("il y a 7 jours")
    expect(m).toContain("clovi.online/p/8KQ2abcdEFGH")
    expect(m).not.toContain("*clovi.online")
    expect(m).not.toMatch(/\{\w+\}/)
  })

  it("nom du parent vide : Monsieur ou Madame", () => {
    const t = TEXTES[0].texte
    expect(rendreMessage(t, { ...base, nomPayeur: "" })).toContain("Bonjour Monsieur,")
    expect(rendreMessage(t, { ...base, civilite: "Mme", nomPayeur: null })).toContain("Bonjour Madame,")
  })

  it("sans compte marchand : la phrase du lien est retirée", () => {
    for (const t of TEXTES.filter((x) => x.moment !== "confirmation")) {
      const m = rendreMessage(t.texte, { ...base, lienPaiement: null })
      expect(m).not.toContain("clovi.online/p/")
      expect(m).not.toMatch(/\n\n\n/)
      expect(m).not.toMatch(/\{\w+\}/)
    }
  })

  it("les 12 textes : aucune balise restante et 1 024 caractères au plus, même avec 6 enfants", () => {
    const six = ["Kossi", "Ama", "Efua", "Yao", "Akosua", "Kwame"].map((p) => ({ prenom: p, groupe: "CM2 A" }))
    for (const t of TEXTES) {
      const m = rendreMessage(t.texte, { ...base, beneficiaires: six, objets: ["la tranche 2 de scolarité", "la cantine de janvier", "le transport de janvier"] })
      expect(m.length).toBeLessThanOrEqual(LIMITE_CARACTERES)
      expect(m).not.toMatch(/\{\w+\}/)
      expect(m).toContain("Les Étoiles")
    }
  })

  it("plusieurs frais", () => {
    const m = rendreMessage(TEXTES[0].texte, { ...base, objets: ["la tranche 2 de scolarité", "la cantine de janvier"] })
    expect(m).toContain("la tranche 2 de scolarité et la cantine de janvier")
  })

  it("aperçu : gras et lien séparés", () => {
    const parts = morceauxApercu("Payez *292 500 FCFA* ici : clovi.online/p/8KQ2abcdEFGH\nMerci")
    expect(parts.find((p) => p.gras)?.texte).toBe("292 500 FCFA")
    expect(parts.find((p) => p.lien)?.texte).toBe("clovi.online/p/8KQ2abcdEFGH")
  })

  it("balises en pastilles : groupes d'un seul tenant", () => {
    const parts = decouperBalises("Bonjour {civilite} {nom_parent}, pour {prenom_eleve} ({classe}) : {montant}")
    expect(parts.filter((p) => p.balise).map((p) => p.balise)).toEqual(["Parent", "Élève et classe", "Montant"])
  })
})
