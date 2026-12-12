import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "@fontsource/inter/400.css"
import "@fontsource/inter/500.css"
import "@fontsource/inter/600.css"
import "@fontsource/montserrat/500.css"
import "@fontsource/montserrat/600.css"
import "@fontsource/montserrat/700.css"
import "@fontsource/montserrat/800.css"
import "@fontsource/fredoka/600.css"
import "@fontsource/fredoka/700.css"
import "@fontsource/orbitron/700.css"
import "@fontsource/orbitron/900.css"
import "./globals.css"
import { SITE } from "@/lib/site"


const TITLE = "Driza — Sistema de gestión, tienda online y punto de venta | Mendoza, Argentina"
const DESCRIPTION =
  "Sistema de gestión, tienda online y punto de venta para comercios, campings y negocios de Argentina. Ecosistema de productos: DrizaLink (ventas online y punto de venta), DrizaTx (turnos y colas), DrizaCamp (campings), Dribot (WhatsApp), DrizaPoints (fidelización) y Locus (reservas de canchas y turnos). Hecho en Argentina."

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s | Driza" },
  description: DESCRIPTION,
  applicationName: "Driza",
  keywords: ["sistema de gestión", "sistema de gestión para comercios", "tienda online", "crear tienda online", "sistema de ventas", "sistema de stock", "software de gestión", "software a medida", "Mendoza", "e-commerce", "punto de venta", "gestión de turnos", "sistema de colas", "software para campings", "programa de puntos", "sistema de reservas de canchas", "chatbot WhatsApp", "Argentina"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE.url, siteName: "Driza", title: TITLE, description: DESCRIPTION, locale: "es_AR" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  ...(SITE.googleVerification ? { verification: { google: SITE.googleVerification } } : {}),
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Driza", url: SITE.url, logo: `${SITE.url}/driza-d-dorada.png`, areaServed: "AR", description: "Sistemas de gestión, tiendas online y puntos de venta para comercios y negocios, hechos en Mendoza, Argentina." },
    { "@type": "WebSite", name: "Driza", url: SITE.url, inLanguage: "es-AR" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
