import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Van den Berg Accountants | Financieel Administratie & Advies",
  description: "Van den Berg Accountants is uw vertrouwde partner voor boekhouding, fiscaal advies en administratie. Sinds 1987 helpen wij ondernemers met hun financiële zaken.",
  keywords: "accountant, boekhouding, fiscaal advies, Utrecht, administratie, belastingadviseur, jaarrekening",
  robots: "noindex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased">
        <div className="[body:has(header.fixed)_&]:pt-20">
          <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-warm-charcoal text-warm-cream">
            Dit is een demowebsite van TechSolutionsUtrecht. Van den Berg Accountants is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
          </p>
        </div>
        {children}
      </body>
    </html>
  );
}
