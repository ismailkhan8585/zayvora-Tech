import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      {/* Header is fixed, content flows behind it */}
      <main className="flex-1 w-full overflow-x-hidden">{children}</main>
      <Footer />
    </div>
  )
}

