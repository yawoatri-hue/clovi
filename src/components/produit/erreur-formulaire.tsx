import { Alert, AlertDescription } from "@/components/ui/alert"

/** Message d'erreur général en haut d'un formulaire de compte. */
export function ErreurFormulaire({ message }: { message?: string }) {
  if (!message) return null
  return (
    <Alert variant="destructive">
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  )
}
