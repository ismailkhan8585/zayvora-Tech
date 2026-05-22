import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin Login | Zayvora Tech',
  description:
    'Secure staff login for Zayvora Tech admin — manage blog posts, projects, services, and inbound leads.',
  robots: { index: false, follow: false },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children
}
