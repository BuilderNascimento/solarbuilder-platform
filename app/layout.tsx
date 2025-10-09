import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import Analytics from '@/components/Analytics'
import Chatbot from '@/components/chatbot/Chatbot'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nova Era - Energia Solar e Mobilidade Elétrica',
  description: 'Reduza até 70% da sua conta de luz com energia solar. Soluções completas em energia fotovoltaica e mobilidade elétrica sustentável.',
  keywords: 'energia solar, painéis solares, mobilidade elétrica, economia de energia, sustentabilidade',
  authors: [{ name: 'Nova Era' }],
  openGraph: {
    title: 'Nova Era - Energia Solar',
    description: 'Reduza até 70% da sua conta de luz',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} overflow-x-hidden`}>
        <Analytics />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Chatbot />
      </body>
    </html>
  )
}

