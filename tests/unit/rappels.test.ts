import { describe, expect, it } from "vitest"
import { libelleRappel, libellesEnDouble, nomRappel, phraseRappel, type ReglageRappel } from "@/secteur-ecole/rappels"

const r = (moment: ReglageRappel["moment"], jours: number | null, actif = true): ReglageRappel => ({ ordre: 1, moment, jours, heure: "08:00", version: 1, actif })

describe("rappels.ts (spec §2.3)", () => {
  it("libellés J-x", () => {
    expect(libelleRappel(r("avant", 7))).toBe("J-7")
    expect(libelleRappel(r("jour_meme", null))).toBe("J0")
    expect(libelleRappel(r("apres", 15))).toBe("J+15")
  })
  it("changer 3 jours en 2 jours change le libellé", () => {
    const x = r("avant", 3)
    expect(libelleRappel(x)).toBe("J-3")
    expect(libelleRappel({ ...x, jours: 2 })).toBe("J-2")
  })
  it("phrases longues", () => {
    expect(phraseRappel(r("avant", 7))).toBe("7 jours avant l'échéance")
    expect(phraseRappel(r("apres", 1))).toBe("1 jour après l'échéance")
    expect(phraseRappel(r("jour_meme", null))).toBe("Le jour de l'échéance")
  })
  it("noms", () => {
    expect(nomRappel(1)).toBe("1er rappel")
    expect(nomRappel(5)).toBe("5e rappel")
  })
  it("deux rappels actifs le même jour", () => {
    expect(libellesEnDouble([r("avant", 3), r("avant", 3), r("apres", 7)])).toEqual(["J-3"])
    expect(libellesEnDouble([r("avant", 3), r("avant", 3, false)])).toEqual([])
  })
})
