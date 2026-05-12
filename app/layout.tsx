import type { Metadata } from 'next'
import { Cairo, Roboto } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { NotificationProvider } from '@/context/NotificationContext'
import { Notifications } from '@/components/ui/Notification'
import { AuthProvider } from '@/components/providers/AuthProvider'
import FixedContactWidget from '@/components/ui/FixedContactWidget'
import { Analytics } from "@vercel/analytics/next"

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-cairo',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.zayvoratech.com'),
  title: 'Zayvora Tech | Innovative IT Solutions',
  description: 'Zayvora Tech is a leading IT company delivering innovative software solutions, web development, mobile apps, and digital transformation services. Transform your business with cutting-edge technology.',
  keywords: 'IT company, software development, web development, mobile apps, digital transformation, tech solutions, Zayvora Tech',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
    shortcut: '/logo.png',
  },
  openGraph: {
title: "Zayvora Tech | Pakistan's #1 Digital Growth Partner — Websites, Ads, Stores & More",
    description: 'Zayvora Tech is a leading IT company delivering innovative software solutions and digital transformation services.',
    url: 'https://zayvora.com',
    siteName: 'Zayvora Tech',
    locale: 'en_SA',
    alternateLocale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Zayvora Tech Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  title: "Zayvora Tech | Pakistan's #1 Digital Growth Partner — Websites, Ads, Stores & More",
    description: 'Zayvora Tech is a leading IT company delivering innovative software solutions and digital transformation services.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr" className={`${roboto.variable} ${cairo.variable}`}>
       <head>
         <link
           rel="stylesheet"
           href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
         />
         <meta name="pinterest-site-verification" content="8805968221032171ae4e724c802f0589" />
         <script
           type="application/ld+json"
           dangerouslySetInnerHTML={{
             __html: JSON.stringify({
               "@context": "https://schema.org",
               "@type": "Organization",
               "name": "Zayvora Tech",
               "url": "https://zayvora.com",
               "logo": "https://zayvora.com/logo.png",
               "description": "Zayvora Tech is a leading IT company delivering innovative software solutions, web development, mobile apps, and digital transformation services.",
               "sameAs": [
                 "https://facebook.com/zayvora",
                 "https://twitter.com/zayvora",
                 "https://linkedin.com/company/zayvora"
               ]
             })
           }}
         />
       </head>
      <body className="font-roboto">
        <AuthProvider>
          <NotificationProvider>
            <main>{children}</main>
            <FixedContactWidget />
            <Notifications />
          </NotificationProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
    
