import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Zayvora Tech | Pakistan Digital Growth Agency',
  description:
    "Meet the team behind Pakistan's most complete digital growth agency. Learn how Zayvora Tech was founded and why 200+ businesses trust us with their entire online presence.",
  openGraph: {
    title: 'About Zayvora Tech',
    description:
      "Meet the team behind Pakistan's most complete digital growth agency. Learn how Zayvora Tech was founded and why 200+ businesses trust us with their entire online presence.",
    url: 'https://www.zayvoratech.com/about',
    siteName: 'Zayvora Tech',
    locale: 'en_US',
    type: 'website',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
