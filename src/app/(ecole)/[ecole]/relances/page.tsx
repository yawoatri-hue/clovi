import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ModuleAVenir } from "@/components/produit/module-a-venir"
import { ecoleCourante } from "@/server/contexte"
import { aDroit } from "@/secteur-ecole/modules"

export const metadata: Metadata = { title: "Relances" }

export default async function PageModule({ params }: { params: Promise<{ ecole: string }> }) {
  const { membre } = await ecoleCourante((await params).ecole)
  if (!aDroit(membre, "relances", "voir")) notFound()
  return <ModuleAVenir titre="Relances" />
}
