'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  Facebook,
  Instagram,
  Youtube,
  Music,
  Twitter,
  ShoppingBag,
  Store,
  ShoppingCart,
  Globe,
  TrendingUp,
  Users,
  ArrowRight,
  MessageCircle
} from 'lucide-react';

interface PlatformReach {
  name: string;
  users: string;
  metric: string;
  color: string;
}

const socialPlatforms: PlatformReach[] = [
  { name: "Facebook", users: "3.07B", metric: "Monthly Active Users", color: "#1877F2" },
  { name: "Instagram", users: "3B", metric: "Monthly Active Users", color: "#E4405F" },
  { name: "WhatsApp", users: "3B", metric: "Monthly Active Users", color: "#25D366" },
  { name: "YouTube", users: "2.7B", metric: "Monthly Active Users", color: "#FF0000" },
  { name: "TikTok", users: "1.9B", metric: "Monthly Active Users", color: "#000000" },
  { name: "X (Twitter)", users: "586M", metric: "Monthly Active Users", color: "#000000" }
];

const ecommercePlatforms: PlatformReach[] = [
  { name: "Alibaba", users: "925M", metric: "Active Users", color: "#F6F9FC" },
  { name: "Amazon", users: "310M", metric: "Active Buyers", color: "#FF9900" },
  { name: "eBay", users: "134M", metric: "Active Buyers", color: "#E53238" },
  { name: "Daraz", users: "40M", metric: "Monthly Active Users", color: "#FF6A00" }
];

const getPlatformIcon = (name: string) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('facebook')) return Facebook;
  if (lowerName.includes('instagram')) return Instagram;
  if (lowerName.includes('youtube')) return Youtube;
  if (lowerName.includes('tiktok')) return Music;
  if (lowerName.includes('twitter') || lowerName.includes('x')) return Twitter;
  if (lowerName.includes('whatsapp')) return MessageCircle;
  if (lowerName.includes('alibaba')) return ShoppingBag;
  if (lowerName.includes('amazon')) return ShoppingCart;
  if (lowerName.includes('ebay')) return Store;
  if (lowerName.includes('daraz')) return ShoppingBag;
  return Globe;
};

const Counter = ({ target, suffix = '' }: { target: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const numericValue = parseFloat(target);
  const isBillion = target.includes('B');
  const isMillion = target.includes('M');
  
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = numericValue / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);
  
  const formattedCount = isBillion 
    ? count.toFixed(1) + 'B'
    : isMillion
    ? Math.floor(count).toLocaleString() + 'M'
    : Math.floor(count).toLocaleString();
  
  return <span ref={ref}>{formattedCount}{suffix}</span>;
};

export default function GlobalReachSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm overflow-hidden">
      {/* Background bubbles with brand colors */}
      
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#b5cc00]/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#7b2fbe]/10 rounded-full blur-2xl animate-float-delayed"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
        

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d0d0d] mb-4"
          >
            Reach{' '}
            <span className="relative inline-block">
              <span className="text-[#b5cc00]">Billions</span>
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#b5cc00]/30 rounded-full"></span>
            </span>{' '}
            of Customers Worldwide
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-[#0d0d0d]/80 max-w-3xl mx-auto leading-relaxed"
          >
            Through our integrated digital presence solutions, your business can tap into billions of active users 
            across social media and e-commerce platforms worldwide.
          </motion.p>
        </motion.div>

        {/* Social Media Platforms Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-xl md:text-2xl font-bold text-[#0d0d0d] mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#b5cc00]" />
            Social Media Platforms
            <span className="text-sm font-normal text-[#0d0d0d]/50 ml-2">Monthly Active Users</span>
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {socialPlatforms.map((platform, index) => {
              const Icon = getPlatformIcon(platform.name);
              return (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#b5cc00]/30">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${platform.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: platform.color }} />
                    </div>
                    <h4 className="font-semibold text-[#0d0d0d] text-sm mb-1">{platform.name}</h4>
                    <p className="text-lg font-bold text-[#b5cc00]">{platform.users}</p>
                    <p className="text-[10px] text-[#0d0d0d]/40 uppercase tracking-wider">{platform.metric}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* E-commerce Platforms Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-xl md:text-2xl font-bold text-[#0d0d0d] mb-6 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-[#b5cc00]" />
            E-commerce Marketplaces
            <span className="text-sm font-normal text-[#0d0d0d]/50 ml-2">Active Buyers & Users</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ecommercePlatforms.map((platform, index) => {
              const Icon = getPlatformIcon(platform.name);
              return (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <div className="bg-white rounded-xl p-5 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#b5cc00]/30">
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${platform.color}20` }}
                    >
                      <Icon className="w-7 h-7" style={{ color: platform.color === "#F6F9FC" ? "#FF6B00" : platform.color }} />
                    </div>
                    <h4 className="font-semibold text-[#0d0d0d] text-lg mb-1">{platform.name}</h4>
                    <p className="text-2xl font-bold text-[#b5cc00]">{platform.users}</p>
                    <p className="text-xs text-[#0d0d0d]/50">{platform.metric}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Total Reach Stat Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8"
        >
          <div className="bg-gradient-to-r from-[#b5cc00]/10 via-white to-[#7b2fbe]/10 rounded-2xl p-8 md:p-10 text-center">
            <motion.div
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-4 shadow-sm">
                <Globe className="w-5 h-5 text-[#b5cc00]" />
                <span className="text-sm font-medium text-[#7b2fbe]">Total Global Reach</span>
              </div>
              
              <div className="text-5xl md:text-7xl font-bold text-[#0d0d0d] mb-3">
                {isInView ? <Counter target="15" /> : "15"}<span className="text-[#b5cc00]">B+</span>
              </div>
              
              <p className="text-lg text-[#0d0d0d]/70 mb-6">
                potential customers worldwide across all platforms
              </p>
              
              <p className="text-sm text-[#0d0d0d]/60 max-w-2xl mx-auto mb-8">
                Zayvora Tech provides complete digital presence solutions to help your business 
                tap into this massive global market. From social media management to e-commerce 
                integration, we handle everything.
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start Your Global Journey
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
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
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slower { animation: pulse-slower 7s ease-in-out infinite; }
        .animate-float { animation: float 12s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 14s ease-in-out infinite; }
      `}</style>
    </section>
  );
}