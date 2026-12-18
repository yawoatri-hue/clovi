import { redirect } from "next/navigation"

import { ecoleCourante } from "@/server/contexte"

export default async function Parametres({ params }: { params: Promise<{ ecole: string }> }) {
  const { ecole: slug } = await params
  const { membre } = await ecoleCourante(slug)
  redirect(`/${slug}/parametres/${membre.role === "administrateur" ? "ecole" : "profil"}`)
}
