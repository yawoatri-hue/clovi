import "server-only"
import { randomBytes } from "node:crypto"
import { fileTypeFromBuffer } from "file-type"
import sharp from "sharp"

// Spec §9.2 : type réel vérifié par le contenu, ré-encodage WEBP, SVG refusé, 2 Mo, nom aléatoire.
export const TYPES_ACCEPTES = ["image/png", "image/jpeg", "image/webp"] as const
export const TAILLE_MAX = 2 * 1024 * 1024
export const MSG_FORMAT = "Format non accepté : PNG, JPG ou WEBP."
export const MSG_POIDS = "Image trop lourde : 2 Mo maximum."

export type ResultatImage = { ok: true; webp: Buffer; nom: string } | { ok: false; erreur: string }

/** Vérifie et ré-encode une image envoyée (logo carré « inside », photo « cover »), 512 px au plus. */
export async function traiterImage(octets: Buffer, forme: "logo" | "photo"): Promise<ResultatImage> {
  if (octets.byteLength > TAILLE_MAX) return { ok: false, erreur: MSG_POIDS }
  const type = await fileTypeFromBuffer(octets)
  if (!type || !(TYPES_ACCEPTES as readonly string[]).includes(type.mime)) return { ok: false, erreur: MSG_FORMAT }
  try {
    const webp = await sharp(octets, { limitInputPixels: 40_000_000 })
      .rotate() // applique l'orientation EXIF avant de retirer les métadonnées
      .resize(512, 512, { fit: forme === "photo" ? "cover" : "inside", withoutEnlargement: true })
      .webp({ quality: 86 })
      .toBuffer() // sharp ne recopie aucune métadonnée (EXIF, GPS) par défaut
    return { ok: true, webp, nom: `${randomBytes(16).toString("hex")}.webp` }
  } catch {
    return { ok: false, erreur: MSG_FORMAT }
  }
}
