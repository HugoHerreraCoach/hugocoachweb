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

import { headers } from "next/headers";

// 2. Configura cada fuente para que use una variable CSS
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat", // Variable para la fuente principal (archivo variable: un solo peso de descarga)
  style: ["normal", "italic"],
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-barlow", // Variable para Barlow
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow-condensed", // Variable para Barlow Condensed
  weight: ["400", "700"],
  display: "swap",
});

const tangerine = Tangerine({
  subsets: ["latin"],
  variable: "--font-tangerine", // Variable para Tangerine
  weight: ["400", "700"],
  display: "swap",
});

/** Los subdominios son embudos aparte: conservan sus metadatos de siempre. */
export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  if (headersList.get("x-is-subdomain") === "true") {
    return { title: "Hugo Herrera Coach", description: "Sitio web de coaching profesional de Hugo Herrera" };
  }
  const title = "Hugo Herrera | Entrenamiento de ventas para empresas en Perú";
  const description =
    "Entreno a tu equipo de ventas en tu propia empresa: práctica con llamadas reales, seguimiento de 3 meses y garantía por contrato. En todo el Perú.";
  return {
    metadataBase: new URL("https://www.hugoherreracoach.com"),
    title,
    description,
    openGraph: { title, description, locale: "es_PE", type: "website", images: ["/images/casosdeexito/unialfaInmobiliaria.jpg"] },
  };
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
        className={`${montserrat.variable} ${barlow.variable} ${barlowCondensed.variable} ${tangerine.variable} antialiased`}
      >
        {!isSubdomain && <Menu />}
        <main>{children}</main>
        {!isSubdomain && <Footer />}
      </body>
    </html>
  );
}