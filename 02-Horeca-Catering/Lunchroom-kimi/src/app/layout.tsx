import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'De Lunchkamer | Horeca & Catering Utrecht',
  description: 'Dagverse broodjes, huisgemaakte soepen en verrassende salades. Wij verzorgen jouw lunch met passie en lokale ingrediënten.',
  robots: 'noindex',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-body text-base text-primary bg-warm-white overflow-x-hidden">
        <div className="bg-warm-white [body:has(header.fixed)_&]:pt-[84px]">
          <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-primary text-white">
            Dit is een demowebsite van TechSolutionsUtrecht. De Lunchkamer is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
          </p>
        </div>
        {children}
      </body>
    </html>
  )
}
