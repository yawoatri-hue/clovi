/** Réponse d'une action de formulaire : erreurs par champ, message général, valeurs à remettre. */
export type EtatFormulaire = { erreurs?: Record<string, string>; message?: string; ok?: boolean; valeurs?: Record<string, string> }
