import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'RobotikkTech – Elektronikkreparasjon',
  description: 'Profesjonell reparasjon av spillkonsoller, PC-er og hjemmeelektronikk. No fix, no fee.',
  icons: {
    icon: [
      {url: '/favicon_32.png',sizes: '32x32', type: 'image/png'},
      {url: '/favicon.ico'},
    ],
    apple: '/apple-touch-icon.png'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="no">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
