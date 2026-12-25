import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActionButton } from "@/components/floating-action-button";

export const metadata: Metadata = {
  title: "Bureau Dekker | Administratiekantoor in Utrecht",
  description: "Uw vertrouwde partner voor administratie, belastingen en financieel advies. Persoonlijke service met een modern perspectief.",
  keywords: "administratiekantoor, boekhouding, belastingen, Utrecht, financieel advies, salarisadministratie",
  robots: "noindex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-[#2C2420] text-[#F5F0E8]">
          Dit is een demowebsite van TechSolutionsUtrecht. Bureau Dekker is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
        </p>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingActionButton />
      </body>
    </html>
  );
}
