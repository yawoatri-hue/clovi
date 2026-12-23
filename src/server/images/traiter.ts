import "server-only"
import { randomBytes } from "node:crypto"
import { fileTypeFromBuffer } from "file-type"
import sharp from "sharp"

import { LIMITES, MSG_FORMAT, MSG_POIDS, TYPES_IMAGE } from "@/lib/constantes"

// Spec §9.2 : type réel vérifié par le contenu, ré-encodage WEBP, SVG refusé, 2 Mo, nom aléatoire.
export type ResultatImage = { ok: true; webp: Buffer; nom: string } | { ok: false; erreur: string }

/** Vérifie et ré-encode une image envoyée (logo carré « inside », photo « cover »), 512 px au plus. */
export async function traiterImage(octets: Buffer, forme: "logo" | "photo"): Promise<ResultatImage> {
  if (octets.byteLength > LIMITES.imageOctets) return { ok: false, erreur: MSG_POIDS }
  const type = await fileTypeFromBuffer(octets)
  if (!type || !TYPES_IMAGE.includes(type.mime)) return { ok: false, erreur: MSG_FORMAT }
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
