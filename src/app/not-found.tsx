import Link from "next/link"
import { CompassIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function PageIntrouvable() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center p-10">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CompassIcon />
          </EmptyMedia>
          <EmptyTitle>Page introuvable</EmptyTitle>
          <EmptyDescription>Cette page n&apos;existe pas ou vous n&apos;y avez pas accès.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button nativeButton={false} render={<Link href="/" />}>
            Retour à l&apos;accueil
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
