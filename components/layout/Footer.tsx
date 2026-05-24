'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone, ChevronRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { href: '/founder', label: 'Our Founder' },
    { href: '/case-studies', label: 'Case Studies' },
    { href: '/testimonials', label: 'Client Reviews' },
    { href: '/careers', label: 'Careers' },
    { href: '/business-solutions', label: 'Business Solutions' },
    { href: '/faq', label: 'FAQ' },
    
  ];

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Talk to Us' },
  ];

  const serviceLinks = [
    { href: '/services', label: 'Web Development' },
    { href: '/services', label: 'App Development' },
    { href: '/services', label: 'UI/UX Design' },
    { href: '/services', label: 'Cloud Solutions' },
    { href: '/services', label: 'IT Consulting' },
  ];

 const contactInfo = [
  { icon: Mail, label: 'hello@zayvoratech.com', href: 'mailto:hello@zayvoratech.com' },
  { icon: Phone, label: '+923235517140', href: 'tel:+923235517140' },
  { icon: MapPin, label: 'Pakistan-Based. Serving Clients Worldwide.', href: null },
];

 const socialLinks = [
  { icon: Facebook, label: 'Facebook', link: 'https://www.facebook.com/share/1DHgBNM4zQ/' },
  { icon: Twitter, label: 'Twitter', link: 'https://twitter.com/zayvoratech' },
  { icon: Instagram, label: 'Instagram', link: 'https://www.instagram.com/zayvoratech.pk?igsh=Ym1hNjBoOWRkN2tx' },
  { icon: Linkedin, label: 'LinkedIn', link: 'https://www.linkedin.com/company/zayvoratech/' },
];

  return (
    <footer className="bg-[#371c52] text-white w-full" style={{ backgroundColor: '#371c52' }}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#b5cc00] to-[#7b2fbe] rounded-xl flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Zayvora Tech"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold">Zayvora Tech</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-3">
              Your Business. Our Obsession. Pakistan&apos;s most complete digital growth agency — websites, stores,
              ads, branding, content, and more. One team. One fee. Real results.
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Zayvora TalentSphere — Connecting Pakistan&apos;s top digital professionals with businesses that need
              them. Find talent. Find opportunity. Find growth.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#b5cc00] hover:text-[#371c52] transition-colors"
                  aria-label={item.label}
                >
                  <item.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#b5cc00]">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-[#b5cc00] transition-colors text-sm flex items-center gap-2"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#b5cc00]">Explore</h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-[#b5cc00] transition-colors text-sm flex items-center gap-2"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#b5cc00]">Our Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-[#b5cc00] transition-colors text-sm flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#b5cc00]">Contact Info</h3>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-center gap-2 text-white/60 text-sm">
                  <item.icon className="w-4 h-4 text-[#b5cc00]" />
                  {item.href ? (
                    <a href={item.href} className="hover:text-[#b5cc00] transition-colors">
                      {item.label}
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </li>
              ))}
            </ul>
            <a
              href="/contact"
              className="inline-flex items-center mt-6 px-5 py-2.5 bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 text-sm"
            >
              <span>Get Free Strategy Call</span>
              <ChevronRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-white/40 text-sm text-center md:text-left">
            &copy; {currentYear} Zayvora Tech. All rights reserved. Crafted with precision in Pakistan. Serving clients
            worldwide.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-white/40 hover:text-[#b5cc00] transition-colors text-sm">
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link href="#" className="text-white/40 hover:text-[#b5cc00] transition-colors text-sm">
              Terms of Service
            </Link>
            <span className="text-white/20">|</span>
            <Link href="#" className="text-white/40 hover:text-[#b5cc00] transition-colors text-sm">
              Cookie Policy
            </Link>
          </div>
          <p className="text-white/40 text-sm">
            Powered by <span className="text-[#b5cc00]">Zayvora TalentSphere</span>
          </p>
        </div>
      </div>
    </footer>
  );
}