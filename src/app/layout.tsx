import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Stylsofresh - Nettoyage Premium de Sneakers',
  description: 'Service de nettoyage professionnel pour vos sneakers. Redonnez vie a vos baskets preferees avec Stylsofresh.',
  keywords: ['nettoyage sneakers', 'cleaning sneakers', 'baskets', 'chaussures', 'premium'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={dmSans.variable}>
      <body className="font-sans antialiased bg-background text-dark">
        {children}
      </body>
    </html>
  )
}
