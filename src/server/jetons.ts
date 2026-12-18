import "server-only"
import { createHash, randomBytes } from "node:crypto"

/** Empreinte SHA-256 d'un jeton : seule l'empreinte est stockée en base. */
export function empreinte(jeton: string) {
  return createHash("sha256").update(jeton).digest("hex")
}

/** Jeton aléatoire pour un lien (invitation, page parent) : 32 octets en base64url. */
export function nouveauJeton() {
  return randomBytes(32).toString("base64url")
}
