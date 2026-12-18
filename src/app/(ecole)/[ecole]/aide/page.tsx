import type { Metadata } from "next"

import { ModuleAVenir } from "@/components/produit/module-a-venir"
import { ecoleCourante } from "@/server/contexte"

export const metadata: Metadata = { title: "Aide" }

export default async function PageModule({ params }: { params: Promise<{ ecole: string }> }) {
  await ecoleCourante((await params).ecole)
  return <ModuleAVenir titre="Aide" />
}
