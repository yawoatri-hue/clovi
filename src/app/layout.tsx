import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: { default: "Clovi", template: "%s | Clovi" },
  description: "Le recouvrement des frais scolaires, par WhatsApp et mobile money.",
  icons: { icon: "/marque/icone.svg" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={cn("antialiased", geist.variable, geistMono.variable, "font-sans")}>
      <body>
          <TooltipProvider>
            <Toaster>{children}</Toaster>
          </TooltipProvider>
      </body>
    </html>
  )
}
