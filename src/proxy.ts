import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

const PUBLIQUES = ["/connexion", "/inscription", "/mot-de-passe-oublie", "/reinitialiser", "/invitation", "/auth", "/p/", "/r/", "/dev"]

export async function proxy(request: NextRequest) {
  let reponse = NextResponse.next({ request })
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (liste) => {
        liste.forEach(({ name, value }) => request.cookies.set(name, value))
        reponse = NextResponse.next({ request })
        liste.forEach(({ name, value, options }) => reponse.cookies.set(name, value, options))
      },
    },
  })
  const { data } = await supabase.auth.getClaims()
  const chemin = request.nextUrl.pathname
  const publique = PUBLIQUES.some((p) => chemin === p || chemin.startsWith(p.endsWith("/") ? p : p + "/") || chemin.startsWith(p + "?"))
  if (!data?.claims && !publique) {
    const url = request.nextUrl.clone()
    url.pathname = "/connexion"
    url.search = chemin !== "/" ? `?suite=${encodeURIComponent(chemin)}` : ""
    return NextResponse.redirect(url)
  }
  return reponse
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|marque/|api/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
}
