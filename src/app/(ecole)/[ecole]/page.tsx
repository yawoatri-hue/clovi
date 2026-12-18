import { redirect } from "next/navigation"

export default async function EcoleRacine({ params }: { params: Promise<{ ecole: string }> }) {
  redirect(`/${(await params).ecole}/accueil`)
}
