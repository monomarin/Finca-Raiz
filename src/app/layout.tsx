import type { Metadata } from "next";
import { Montserrat, Inter, Orbitron } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500"],
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-cosmic",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Cundinamarca Real Estate | Fusagasugá: Patrimonio que florece",
  description: "Plataforma líder en vivienda nueva en Fusagasugá y la Sabana. Encuentra tu hogar ideal donde tu patrimonio florece en cada inversión.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${inter.variable} ${orbitron.variable}`}>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
