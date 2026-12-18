import { describe, expect, it } from "vitest"
import * as f from "@/lib/format"

const s = (x: string) => x.replace(/\u202F/g, " ")

describe("format.ts (spec §6.2)", () => {
  it("montants", () => {
    expect(s(f.montant(1250000))).toBe("1 250 000 FCFA")
    expect(s(f.nombre(1250000))).toBe("1 250 000")
    expect(s(f.nombre(0))).toBe("0")
    expect(s(f.nombre(999))).toBe("999")
    expect(s(f.remise(15000))).toBe("- 15 000")
    expect(f.montant(null)).toBe("-")
  })
  it("montants abrégés (règle 3.16)", () => {
    expect(f.montantAbrege(1140000)).toBe("1,14 M")
    expect(f.montantAbrege(77500000, true)).toBe("77,5 M FCFA")
    expect(f.montantAbrege(150000)).toBe("150 k")
    expect(f.montantAbrege(8900000, true)).toBe("8,9 M FCFA")
    expect(f.montantAbrege(950)).toBe("950")
  })
  it("pourcentages et points", () => {
    expect(s(f.pourcentage(74))).toBe("74 %")
    expect(s(f.pourcentage(74.8, 1))).toBe("74,8 %")
    expect(f.points(3.14, 1)).toBe("3,1 pts")
    expect(f.points(-3)).toBe("3 pts")
    expect(f.delai(2.4)).toBe("2,4 jours")
  })
  it("dates et heures", () => {
    expect(f.date("2026-12-15")).toBe("15/12/2026")
    expect(f.date("2026-12-15T10:42:00Z", "Africa/Lome")).toBe("15/12/2026")
    expect(f.heure("2026-12-15T07:30:00Z", "Africa/Lome")).toBe("07:30")
    expect(f.dateHeure("2026-12-13T10:42:00Z", "Africa/Lome")).toBe("13/12/2026 à 10:42")
    expect(f.jourHistorique("2026-12-15T10:00:00Z", "Africa/Lome", new Date("2026-12-15T18:00:00Z"))).toBe("Aujourd'hui")
    expect(f.jourHistorique("2026-12-14T10:00:00Z", "Africa/Lome", new Date("2026-12-15T18:00:00Z"))).toBe("Hier")
    expect(f.jourHistorique("2026-12-01T10:00:00Z", "Africa/Lome", new Date("2026-12-15T18:00:00Z"))).toBe("1 décembre")
  })
  it("saisies", () => {
    expect(f.lireHeure("8h")).toBe("08:00")
    expect(f.lireHeure("08:00")).toBe("08:00")
    expect(f.lireHeure("7:30")).toBe("07:30")
    expect(f.lireHeure("0830")).toBe("08:30")
    expect(f.lireHeure("25:00")).toBeNull()
    expect(f.lireDate("15/12/2026")).toBe("2026-12-15")
    expect(f.lireDate("31/02/2027")).toBeNull()
    expect(s(f.saisieMontant("150000"))).toBe("150 000")
    expect(f.lireMontant("150 000")).toBe(150000)
    expect(f.estMultipleDe5(33330)).toBe(true)
    expect(f.estMultipleDe5(33333)).toBe(false)
  })
  it("téléphones", () => {
    expect(f.telephone("+22890456712")).toBe("+228 90 45 67 12")
    expect(f.lireTelephone("90 45 67 12", "TG")).toEqual({ ok: true, e164: "+22890456712" })
    expect(f.lireTelephone("+229 01 97 12 34 56", "TG")).toEqual({ ok: true, e164: "+2290197123456" })
    expect(f.lireTelephone("90 12", "TG")).toEqual({ ok: false, erreur: "Numéro incomplet." })
    expect(f.lireTelephone("abc", "TG").ok).toBe(false)
  })
  it("numéros et initiales", () => {
    expect(f.numeroDocument("REC", 2026, 142)).toBe("REC-2026-0142")
    expect(f.numeroDocument("REC", 2026, 10000)).toBe("REC-2026-10000")
    expect(f.initiales("Afi Koffi")).toBe("AK")
    expect(f.initiales("Groupe scolaire Les Étoiles")).toBe("GÉ")
  })
})
