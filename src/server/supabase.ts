import "server-only"
import { createServerClient } from "@supabase/ssr"
import { createClient } from "@supabase/supabase-js"
import { cookies } from "next/headers"

/** Client Supabase de la personne connectée (RLS appliquée). */
export async function clientServeur() {
  const pot = await cookies()
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => pot.getAll(),
      setAll: (liste) => {
        try {
          liste.forEach(({ name, value, options }) => pot.set(name, value, options))
        } catch {
          // appelé depuis un composant serveur : le proxy rafraîchit la session
        }
      },
    },
  })
}

/** Client avec la clé serveur (contourne la RLS). À n'utiliser que dans src/server, pour des actions déjà vérifiées. */
export function clientAdmin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
