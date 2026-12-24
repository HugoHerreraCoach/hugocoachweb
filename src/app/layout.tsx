// src/app/layout.tsx

import type { Metadata } from "next";
import {
  Montserrat,
  Barlow,
  Barlow_Condensed,
  Tangerine,
} from "next/font/google";
import "./globals.css";
import Menu from "@/components/layout/Menu";
import Footer from "@/components/layout/Footer";
import Medicion from "@/components/layout/Medicion";
import { SITIO, metadatosInicio } from "@/lib/metadatos";

import { headers } from "next/headers";

// 2. Configura cada fuente para que use una variable CSS
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat", // Variable para la fuente principal (archivo variable: un solo peso de descarga)
  display: "swap",
});

// Solo Montserrat normal se descarga por adelantado. Las demás se piden cuando una página las usa:
// adelantarlas todas retrasaba casi un segundo la portada en el celular.
const montserratCursiva = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat-cursiva",
  style: "italic",
  display: "swap",
  preload: false,
});

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-barlow", // Variable para Barlow
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow-condensed", // Variable para Barlow Condensed
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

const tangerine = Tangerine({
  subsets: ["latin"],
  variable: "--font-tangerine", // Variable para Tangerine
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

/**
 * Medición de visitas y clics, apagada por decisión de Hugo (24-dic-2026): Vercel la cobra por uso.
 * Para encenderla: activar Web Analytics en Vercel, poner `true` aquí y publicar.
 */
const MEDICION_ACTIVA: boolean = false;

/** Los subdominios son embudos aparte: conservan sus metadatos de siempre. */
export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  if (headersList.get("x-is-subdomain") === "true") {
    return { title: "Hugo Herrera Coach", description: "Sitio web de coaching profesional de Hugo Herrera" };
  }
  // Cada página define lo suyo con `metadatosPagina`; esto cubre a las que no.
  return { metadataBase: new URL(SITIO), title: metadatosInicio.title, description: metadatosInicio.description };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const isSubdomain = headersList.get('x-is-subdomain') === 'true';

  return (
    // La variable de la fuente va también en <html>: Tailwind resuelve `--font-sans` en la raíz y,
    // si solo está en <body>, el navegador cae a la fuente del sistema. Los subdominios se dejan como estaban.
    <html lang="es" className={isSubdomain ? undefined : montserrat.variable}>
      <body
        className={`${montserrat.variable} ${montserratCursiva.variable} ${barlow.variable} ${barlowCondensed.variable} ${tangerine.variable} antialiased`}
      >
        {!isSubdomain && <Menu />}
        <main>{children}</main>
        {!isSubdomain && <Footer />}
        {MEDICION_ACTIVA && !isSubdomain && <Medicion />}
      </body>
    </html>
  );
}