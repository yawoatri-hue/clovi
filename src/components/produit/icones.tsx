import * as React from "react"

/** Icône « élève » (toque + buste), au trait comme lucide. */
export function IconeEleve(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2.5 21 6l-9 3.5L3 6z" />
      <path d="M21 6v4" />
      <path d="M7.5 8v2.5a4.5 4.5 0 0 0 9 0V8" />
      <path d="M4.5 21.5a7.5 7.5 0 0 1 15 0" />
    </svg>
  )
}
