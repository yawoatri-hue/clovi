import { NextResponse, type NextRequest } from "next/server"
import type { EmailOtpType } from "@supabase/supabase-js"

import { clientServeur } from "@/server/supabase"

/** Retour des liens envoyés par e-mail (mot de passe oublié, confirmation) : ouvre la session puis va à la suite. */
export async function GET(request: NextRequest) {
  const url = request.nextUrl
  const code = url.searchParams.get("code")
  const tokenHash = url.searchParams.get("token_hash")
  const type = url.searchParams.get("type") as EmailOtpType | null
  const suiteBrute = url.searchParams.get("suite") ?? "/"
  const suite = suiteBrute.startsWith("/") && !suiteBrute.startsWith("//") ? suiteBrute : "/"
  const supabase = await clientServeur()

  let ok = false
  if (code) ok = !(await supabase.auth.exchangeCodeForSession(code)).error
  else if (tokenHash && type) ok = !(await supabase.auth.verifyOtp({ type, token_hash: tokenHash })).error

  const cible = new URL(ok ? suite : "/mot-de-passe-oublie?lien=expire", url.origin)
  return NextResponse.redirect(cible)
}
