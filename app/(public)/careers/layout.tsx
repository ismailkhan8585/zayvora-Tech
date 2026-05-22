import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Join Our Team | Careers at Zayvora Tech',
  description:
    "Join Zayvora Tech — Pakistan's fastest-growing digital agency. We're hiring creators, builders, and growth obsessives. Real work. Real growth. Real impact.",
  openGraph: {
    title: 'Join Our Team | Zayvora Tech',
    description:
      "Join Zayvora Tech — Pakistan's fastest-growing digital agency. We're hiring creators, builders, and growth obsessives. Real work. Real growth. Real impact.",
    url: 'https://www.zayvoratech.com/careers',
    siteName: 'Zayvora Tech',
    locale: 'en_US',
    type: 'website',
  },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children
}
