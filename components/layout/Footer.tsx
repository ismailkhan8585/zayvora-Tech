'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone, ChevronRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { href: '/', label: 'Home' },
    { href: '/jobs', label: 'Jobs' },
    { href: '/apply', label: 'Apply Now' },
    { href: '/about', label: 'About Us' },
  ];

  const serviceLinks = [
    { href: '/services', label: 'Web Development' },
    { href: '/services', label: 'App Development' },
    { href: '/services', label: 'UI/UX Design' },
    { href: '/services', label: 'Cloud Solutions' },
    { href: '/services', label: 'IT Consulting' },
  ];

  const contactInfo = [
    { icon: Mail, label: 'careers@zayvora.com', href: 'mailto:careers@zayvora.com' },
    { icon: Phone, label: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, label: 'Remote / Worldwide', href: null },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', link: '#' },
    { icon: Twitter, label: 'Twitter', link: '#' },
    { icon: Instagram, label: 'Instagram', link: '#' },
    { icon: Linkedin, label: 'LinkedIn', link: '#' },
  ];

  return (
    <footer className="bg-[#371c52] text-white w-full" style={{ backgroundColor: '#371c52' }}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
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
              <span className="text-xl font-bold">Zayvora TalentSphere</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              The talent acquisition and workforce platform of Zayvora Tech. 
              Connecting skilled professionals with real business opportunities.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#b5cc00] hover:text-[#371c52] transition-colors"
                  aria-label={item.label}
                >
                  <item.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4 text-[#b5cc00]">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((item) => (
                <li key={item.href}>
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
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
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
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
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
            
            {/* CTA Button */}
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center mt-6 px-5 py-2.5 bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 text-sm"
            >
              <span>Get a Quote</span>
              <ChevronRight className="w-4 h-4 ml-2" />
            </motion.a>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-white/40 text-sm">
            &copy; {currentYear} Zayvora Tech. All rights reserved.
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
        </motion.div>
      </div>
    </footer>
  );
}