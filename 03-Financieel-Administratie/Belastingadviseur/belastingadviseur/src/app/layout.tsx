import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "De Brug Adviseurs | Belastingadviseur & Financieel Advies",
  description: "Uw partner in belastingadvies, financiële administratie en bedrijfsadvies. Persoonlijk, professioneel en betrouwbaar sinds 1987.",
  keywords: "belastingadviseur, financieel advies, administratie, boekhouding, Nederland, Utrecht",
  robots: "noindex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-cream-100">
        <div className="pt-16 md:pt-20 lg:[body:has(aside.fixed)_&]:pl-64">
          <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-ink text-cream-50">
            Dit is een demowebsite van TechSolutionsUtrecht. De Brug Adviseurs is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
          </p>
        </div>
        {children}
      </body>
    </html>
  );
}
