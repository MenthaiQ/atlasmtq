import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister'
import SiteHeader from '@/components/SiteHeader'
import UserArea from '@/components/UserArea'
import UploadButton from '@/components/UploadButton'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Атлас русской хтони',
  description: 'Коллективный атлас русского сумрачного ощущения',
  applicationName: 'Атлас',
  appleWebApp: {
    capable: true,
    title: 'Атлас',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#111111',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={`${geistSans.variable} ${geistMono.variable} overflow-x-hidden bg-[#0d0e11] text-gray-200 antialiased`}>
        <ServiceWorkerRegister />
        <Suspense fallback={null}>
          <SiteHeader
            userArea={
              <Suspense fallback={null}>
                <UserArea />
              </Suspense>
            }
          />
        </Suspense>
        {children}
        <UploadButton />        
      </body>
    </html>
  )
}