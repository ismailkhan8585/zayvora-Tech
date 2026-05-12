'use client'


import { useState } from 'react'
import ServiceCard from '@/components/home/ServiceCard'

interface Service {
  id: string
  title: string
  description: string
  shortDescription?: string
  imageUrl?: string | null
  icon?: string | null
  features?: string[] | null
  childServices?: {
    id: string
    name: string
    shortDescription?: string | null
  }[] | null
}

interface ServicesSectionProps {
  services: Service[]
}

export const defaultServices: Service[] = [
  {
    id: '1',
    icon: 'presence',
    title: 'Online Business Presence',
    description:
      'We build your complete online identity from the ground up — professional websites, branded domains, and a powerful digital footprint that makes your business impossible to ignore.',
    features: ['Facebook & Instagram Setup', 'TikTok · LinkedIn · YouTube', 'Optimized Bios & Brand Graphics', 'Unified Digital Presence'],
    imageUrl: 'https://images.unsplash.com/photo-1558346544-55e95636583d?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '2',
    icon: 'social',
    title: 'Daily Social Media Management',
    description:
      'Daily handling of all your social media accounts — content planning, posting, community engagement, and growth strategies that keep your audience connected and growing.',
    features: ['Monthly Content Calendar', 'Reels, Stories & Carousels', 'DM & Comment Management', 'Monthly Analytics Report'],
    imageUrl: 'https://images.unsplash.com/photo-1611162617213-6d1aa1f6df24?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '3',
    icon: 'ecommerce',
    title: 'E-Commerce Store Setup',
    description:
      'Full setup and daily management of your online store — product listings, inventory, order handling, and everything needed to sell seamlessly across platforms.',
    features: ['Daraz · Amazon · Etsy · eBay', 'TikTok Shop & Facebook Shop', 'SEO-Optimized Listings', 'Lifetime Order Management'],
    imageUrl: 'https://images.unsplash.com/photo-1585160420822-754245640595?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '4',
    icon: 'web',
    title: 'Custom Website Development',
    description:
      'Professional websites built with modern technologies. We create responsive, scalable, and secure web solutions tailored to your business needs.',
    features: ['WordPress · Shopify · Next.js', 'Mobile-Responsive Design', 'SEO-Optimized from Day One', 'Lifetime Maintenance Included'],
    imageUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '5',
    icon: 'ads',
    title: 'Meta & TikTok Ads Management',
    description:
      'Strategic Facebook and Instagram ad campaigns built to drive real results — targeted reach, optimized spend, and measurable ROI for your business every month.',
    features: ['Facebook & Instagram Campaigns', 'TikTok Ads Strategy', 'A/B Testing & Budget Control', 'Monthly ROAS Reports'],
    imageUrl: 'https://images.unsplash.com/photo-1503428593586-7255bd76467c?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '6',
    icon: 'design',
    title: 'Graphic Design & Branding',
    description:
      'Professional visual content that tells your brand story — product photography, promotional videos, reels, and graphics crafted to captivate and convert.',
    features: ['Logo & Brand Identity Kit', 'Social Media Post Designs', 'Banners, Flyers & Packaging', 'Ad Creatives (Static & Animated)'],
    imageUrl: 'https://images.unsplash.com/photo-1522199755839-a28e8e540b7d?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '7',
    icon: 'video',
    title: 'Video Editing & Production',
    description:
      'Professional visual content that tells your brand story — product photography, promotional videos, reels, and graphics crafted to captivate and convert.',
    features: ['Product & Brand Story Videos', 'Reels & TikTok Short-form Edits', 'Voiceover, Captions & Music', 'YouTube Thumbnails'],
    imageUrl: 'https://images.unsplash.com/photo-1558336243-6a42235b2a23?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '8',
    icon: 'content',
    title: 'Content Creation & Copywriting',
    description: 'We create compelling content that engages your audience and drives conversions.',
    features: ['Platform-specific Captions', 'Blog Posts & SEO Articles', 'Product Descriptions', 'Bilingual Urdu & English'],
    imageUrl: 'https://images.unsplash.com/photo-1457305237443-44c3d5a30b89?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '9',
    icon: 'b2b',
    title: 'B2B & B2C Business Connections',
    description:
      'We help you reach both end customers and business partners — building the right funnels, marketplaces, and outreach strategies to grow every revenue channel.',
    features: ['Manufacturer–Retailer Matching', 'Marketplace Introductions', 'Bulk Buyer Lead Generation', 'Joint Venture Facilitation'],
    imageUrl: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '10',
    icon: 'software',
    title: 'Software & Dashboard Support',
    description:
      'We manage your backend dashboards, analytics, and reporting so you always have full visibility into your business performance without lifting a finger.',
    features: ['E-Commerce Dashboard Management', 'CRM Setup & Management', 'Order Tracking & Fulfillment', 'Third-Party Tool Integrations'],
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2500&auto=format&fit=crop',
  },
  {
    id: '11',
    icon: 'branding',
    title: 'Complete Business Branding',
    description:
      'We build your complete brand identity from the ground up — logo, colors, typography, and brand guidelines that make your business unforgettable.',
    features: ['Brand Strategy & Positioning', 'Logo Design (Primary + Icon)', 'Color Palette & Typography', 'Business Cards & Stationery'],
    imageUrl: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=2500&auto=format&fit=crop',
  },
]

export default function ServicesSection({ services }: ServicesSectionProps) {
  const displayServices = services.length > 0 ? services : defaultServices
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="services" className="py-8 md:py-12 lg:py-16 bg-white relative overflow-hidden">
      {/* Background bubbles */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#A376FF]/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#8C52FF]/10 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#A2B52A]/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#A376FF]/10 rounded-full blur-2xl animate-float-delayed"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A376FF]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading — card style */}
        <div
          className="text-center mb-4 md:mb-16 animate-in fade-in slide-in-from-bottom-8 duration-500"
        >
          <div
            className="bg-gradient-to-r from-[#8C52FF]/8 to-[#A2B52A]/6 rounded-3xl p-8 md:p-10 max-w-4xl mx-auto border border-[#8C52FF]/2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300"
          >
          
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3A3A3A] mb-3">
              Everything Your Business Needs,{' '}
              <span className="text-[#8C52FF] relative inline-block mt-3">
                Online  Handled.
                
              </span>
            </h2>

            <p className="text-lg md:text-xl mt-4 text-[#3A3A3A]/70 max-w-2xl mx-auto leading-relaxed">
              Zayvora Tech provides a complete, end-to-end digital solution covering every aspect of your
business's online operations. Below is a full breakdown of every service we offer, what it includes,
and the value it delivers.
            </p>

            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="w-2 h-2 rounded-full bg-[#8C52FF]/40"></span>
              <span className="w-8 h-1 rounded-full bg-gradient-to-r from-[#8C52FF]/40 to-[#A2B52A]/40"></span>
              <span className="w-2 h-2 rounded-full bg-[#A2B52A]/40"></span>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {displayServices.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="h-full hover:-translate-y-2 transition-transform duration-300 animate-in fade-in slide-in-from-bottom-8"
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

       
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-15px) translateX(10px); }
          50% { transform: translateY(10px) translateX(-10px); }
          75% { transform: translateY(-5px) translateX(15px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(15px) translateX(-10px); }
          50% { transform: translateY(-10px) translateX(10px); }
          75% { transform: translateY(5px) translateX(-15px); }
        }
        .animate-pulse-slow    { animation: pulse-slow    6s ease-in-out infinite; }
        .animate-pulse-slower  { animation: pulse-slower  7s ease-in-out infinite; }
        .animate-float         { animation: float         12s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 14s ease-in-out infinite; }
      `}</style>
    </section>
  )
}