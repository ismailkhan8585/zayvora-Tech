'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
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
  
  const numericValue = parseFloat(target);
  const isBillion = target.includes('B');
  const isMillion = target.includes('M');
  
  useEffect(() => {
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
  }, [numericValue]);
  
  const formattedCount = isBillion 
    ? count.toFixed(1) + 'B'
    : isMillion
    ? Math.floor(count).toLocaleString() + 'M'
    : Math.floor(count).toLocaleString();
  
  return <span>{formattedCount}{suffix}</span>;
};

export default function GlobalReachSection() {
  return (
    <section className="relative py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm overflow-hidden">
      {/* Background bubbles with brand colors */}
      
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#b5cc00]/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#7b2fbe]/10 rounded-full blur-2xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
        

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4"
          >
            Your Next Customer Is Already Online.{' '}
            <span className="relative inline-block">
              <span className="text-[#b5cc00]">Are They Finding You?</span>
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#b5cc00]/30 rounded-full"></span>
            </span>
          </h2>

          <p
            className="text-lg md:text-xl text-[#0d0d0d]/80 max-w-3xl mx-auto leading-relaxed"
          >
            Over 15 billion people use social media and e-commerce platforms every single month. Your business
            already has access to every one of them — if you show up right. Most businesses post randomly, open a
            store and forget it, and run ads with no real strategy. The result? Wasted money. Zero growth.
            Frustrated owners. Zayvora Tech builds your presence on every platform that matters — and manages it
            daily. We don&apos;t just create accounts. We build audiences, drive traffic, and turn scrollers into
            buyers.
          </p>
        </div>

        {/* Social Media Platforms Grid */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-bold text-[#0d0d0d] mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#b5cc00]" />
            Social Media Platforms
            <span className="text-sm font-normal text-[#0d0d0d]/50 ml-2">Monthly Active Users</span>
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {socialPlatforms.map((platform, index) => {
              const Icon = getPlatformIcon(platform.name);
              return (
                <div
                  key={platform.name}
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
                </div>
              );
            })}
          </div>
        </div>

        {/* E-commerce Platforms Grid */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-bold text-[#0d0d0d] mb-6 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-[#b5cc00]" />
            E-commerce Marketplaces
            <span className="text-sm font-normal text-[#0d0d0d]/50 ml-2">Active Buyers & Users</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ecommercePlatforms.map((platform, index) => {
              const Icon = getPlatformIcon(platform.name);
              return (
                <div
                  key={platform.name}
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
                </div>
              );
            })}
          </div>
        </div>

        {/* Total Reach Stat Card */}
        <div className="mt-8">
          <div className="bg-gradient-to-r from-[#b5cc00]/10 via-white to-[#7b2fbe]/10 rounded-2xl p-8 md:p-10 text-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-4 shadow-sm">
                <Globe className="w-5 h-5 text-[#b5cc00]" />
                <span className="text-sm font-medium text-[#7b2fbe]">Total Global Reach</span>
              </div>
              
              <div className="text-5xl md:text-7xl font-bold text-[#0d0d0d] mb-3">
                <Counter target="15" /><span className="text-[#b5cc00]">B+</span>
              </div>
              
              <p className="text-lg text-[#0d0d0d]/70 mb-6">
                potential customers worldwide across all platforms
              </p>
              
              <p className="text-sm text-[#0d0d0d]/60 max-w-2xl mx-auto mb-8">
                Zayvora Tech provides complete digital presence solutions to help your business 
                tap into this massive global market. From social media management to e-commerce 
                integration, we handle everything.
              </p>
              
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#b5cc00] to-[#7b2fbe] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Claim Your Global Presence Now →
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}