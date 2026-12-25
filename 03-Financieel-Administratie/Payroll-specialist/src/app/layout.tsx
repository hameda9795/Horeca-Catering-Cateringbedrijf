import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { FloatingNav } from "@/components/sections/floating-nav";
import { FloatingCTA } from "@/components/sections/floating-cta";
import { Footer } from "@/components/sections/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SalarisPro Nederland | Loonspecificaties, precies en op tijd",
  description: "Professionele salarisadministratie voor MKB in Nederland. Uitbesteden van loonadministratie, loonspecificaties en HR-administratie.",
  keywords: "salarisadministratie, loonadministratie, loonspecificatie, payroll, Nederland, MKB",
  robots: "noindex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-slate-900 text-white border-b border-white/10">
            Dit is een demowebsite van TechSolutionsUtrecht. SalarisPro Nederland is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
          </p>
          <FloatingNav />
          {children}
          <FloatingCTA />
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
