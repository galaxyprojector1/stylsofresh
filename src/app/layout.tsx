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
  title: 'Stylsofresh - Leads Exclusifs et Qualifiés',
  description: 'Votre partenaire pour l\'acquisition de leads exclusifs et hautement qualifiés. Plus de 30 secteurs couverts en France, Suisse et Belgique.',
  keywords: ['leads', 'acquisition', 'leads qualifiés', 'prospection', 'marketing digital', 'B2B'],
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
