import type { NextConfig } from "next"

// En-têtes de sécurité (spec §9.6)
const enTetes = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
]

// Politique de contenu : uniquement nos propres fichiers et Supabase (images, API).
const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
const csp = [
  "default-src 'self'",
  `img-src 'self' data: blob: ${supabase}`,
  `connect-src 'self' ${supabase} ${supabase.replace(/^http/, "ws")}`,
  "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ")
enTetes.push({ key: "Content-Security-Policy", value: csp })

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:chemin*", headers: enTetes }]
  },
}

export default nextConfig
