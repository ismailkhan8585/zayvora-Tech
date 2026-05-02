


// 'use client'

// import { motion } from 'framer-motion'
// import { 
//   ShoppingBag, 
//   Facebook, 
//   Instagram, 
//   Youtube, 
//   Linkedin, 
//   Twitter, 
//   Code2, 
//   Briefcase, 
//   Store,
//   ShoppingCart,
//   Layout,
//   Megaphone,
//   MonitorSmartphone,
//   Building2,
//   Package,
//   Globe,
//   ChartLine,
//   Video,
//   Share2,
//   BarChart3,
//   Music,
//   Hash,
//   Camera
// } from 'lucide-react'

// const platformGroups = [
//   {
//     title: "Business Profile & Company Overview",
//     platforms: [
//       "Company Website",
//       "Business Portfolio",
//       "Client Portal"
//     ]
//   },
//   {
//     title: "E-Commerce Marketplaces",
//     platforms: [
//       "Daraz",
//       "AliExpress / Alibaba",
//       "Amazon",
//       "Etsy",
//       "eBay",
//       "Facebook Shop",
//       "TikTok Shop",
//       "Shopify Stores"
//     ]
//   },
//   {
//     title: "Social Media Platforms",
//     platforms: [
//       "Facebook",
//       "Instagram",
//       "TikTok",
//       "YouTube",
//       "LinkedIn",
//       "Twitter/X",
//       "Pinterest",
//       "Snapchat"
//     ]
//   },
//   {
//     title: "Advertising Platforms",
//     platforms: [
//       "Meta Ads Manager",
//       "TikTok Ads Manager",
//       "Google Ads",
//       "YouTube Ads"
//     ]
//   },
//   {
//     title: "Development Stack",
//     platforms: [
//       "WordPress",
//       "Shopify",
//       "WooCommerce",
//       "Next.js",
//       "React",
//       "Node.js",
//       "PHP / Laravel"
//     ]
//   },
//   {
//     title: "Business Tools",
//     platforms: [
//       "Zoom (Client Meetings)",
//       "Canva / Adobe Suite",
//       "Meta Business Suite",
//       "Google Analytics",
//       "Seller Dashboards"
//     ]
//   }
// ]

// const PlatformsSection = () => {
//   return (
//     <section className="relative py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm overflow-hidden">
//       {/* Background bubbles with brand colors */}
//       <div className="absolute top-20 left-20 w-64 h-64 bg-[#b5cc00]/10 rounded-full blur-3xl animate-pulse-slow"></div>
//       <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#7b2fbe]/10 rounded-full blur-3xl animate-pulse-slower"></div>
//       <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-[#b5cc00]/10 rounded-full blur-2xl animate-float"></div>
//       <div className="absolute bottom-40 left-20 w-56 h-56 bg-[#7b2fbe]/10 rounded-full blur-2xl animate-float-delayed"></div>
      
//       {/* Background decoration */}
//       <div className="absolute top-0 left-0 w-96 h-96 bg-[#b5cc00]/10 rounded-full -ml-48 -mt-48 blur-3xl"></div>
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#7b2fbe]/10 rounded-full -mr-48 -mb-48 blur-3xl"></div>

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Section Intro */}
//         <motion.div 
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12 md:mb-16"
//         >
//           <motion.h2 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.3 }}
//             className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d0d0d] mb-4"
//           >
//             Platforms <span className="text-[#b5cc00] relative inline-block">We Work On
//               <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#b5cc00]/30 rounded-full"></span>
//             </span>
//           </motion.h2>
          
//           <motion.p 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             className="text-lg md:text-xl text-[#0d0d0d]/80 max-w-3xl mx-auto leading-relaxed"
//           >
//             We master over 50+ platforms across e-commerce, social media, advertising, 
//             development, and business tools to deliver comprehensive digital solutions.
//           </motion.p>
//         </motion.div>

//         {/* Platform Groups - Clean List Design */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {platformGroups.map((group, groupIndex) => (
//             <motion.div
//               key={groupIndex}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
//               className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
//             >
//               {/* Group Title */}
//               <h3 className="text-lg md:text-xl font-bold text-[#0d0d0d] mb-4 pb-2 border-b-2 border-[#b5cc00] inline-block">
//                 {group.title}
//               </h3>
              
//               {/* Platforms List */}
//               <ul className="space-y-2 mt-4">
//                 {group.platforms.map((platform, platIndex) => (
//                   <li key={platIndex} className="flex items-start gap-2 text-[#0d0d0d]/70 hover:text-[#0d0d0d] transition-colors">
//                     <span className="text-[#b5cc00] mt-0.5">•</span>
//                     <span className="text-sm md:text-base">{platform}</span>
//                   </li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>

//         {/* Stats Section */}
//         <motion.div 
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, delay: 0.6 }}
//           className="mt-16 text-center"
//         >
//           <div className="bg-gradient-to-r from-[#b5cc00]/10 via-white to-[#7b2fbe]/10 rounded-3xl p-6 md:p-8 max-w-4xl mx-auto">
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               <div>
//                 <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">50+</div>
//                 <div className="text-sm text-[#0d0d0d]/60">Platforms Mastered</div>
//               </div>
//               <div>
//                 <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">15+</div>
//                 <div className="text-sm text-[#0d0d0d]/60">E-Commerce Platforms</div>
//               </div>
//               <div>
//                 <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">8+</div>
//                 <div className="text-sm text-[#0d0d0d]/60">Social Networks</div>
//               </div>
//               <div>
//                 <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">7+</div>
//                 <div className="text-sm text-[#0d0d0d]/60">Tech Stacks</div>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       <style jsx>{`
//         @keyframes pulse-slow {
//           0%, 100% { opacity: 0.3; transform: scale(1); }
//           50% { opacity: 0.6; transform: scale(1.1); }
//         }

//         @keyframes pulse-slower {
//           0%, 100% { opacity: 0.2; transform: scale(1); }
//           50% { opacity: 0.5; transform: scale(1.2); }
//         }

//         @keyframes float {
//           0%, 100% { transform: translateY(0px) translateX(0px); }
//           25% { transform: translateY(-15px) translateX(10px); }
//           50% { transform: translateY(10px) translateX(-10px); }
//           75% { transform: translateY(-5px) translateX(15px); }
//         }

//         @keyframes float-delayed {
//           0%, 100% { transform: translateY(0px) translateX(0px); }
//           25% { transform: translateY(15px) translateX(-10px); }
//           50% { transform: translateY(-10px) translateX(10px); }
//           75% { transform: translateY(5px) translateX(-15px); }
//         }

//         .animate-pulse-slow {
//           animation: pulse-slow 6s ease-in-out infinite;
//         }

//         .animate-pulse-slower {
//           animation: pulse-slower 7s ease-in-out infinite;
//         }

//         .animate-float {
//           animation: float 12s ease-in-out infinite;
//         }

//         .animate-float-delayed {
//           animation: float-delayed 14s ease-in-out infinite;
//         }
//       `}</style>
//     </section>
//   )
// }

// export default PlatformsSection


'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const platformGroups = [
  {
    title: "Business Profile",
    platforms: [
      "Company Website",
      "Business Portfolio",
      "Client Portal"
    ]
  },
  {
    title: "E-Commerce",
    platforms: [
      "Daraz",
      "AliExpress / Alibaba",
      "Amazon",
      "Etsy",
      "eBay",
      "Facebook Shop",
      "TikTok Shop",
      "Shopify Stores"
    ]
  },
  {
    title: "Social Media",
    platforms: [
      "Facebook",
      "Instagram",
      "TikTok",
      "YouTube",
      "LinkedIn",
      "Twitter/X",
      "Pinterest",
      "Snapchat"
    ]
  },
  {
    title: "Advertising",
    platforms: [
      "Meta Ads Manager",
      "TikTok Ads Manager",
      "Google Ads",
      "YouTube Ads"
    ]
  },
  {
    title: "Development",
    platforms: [
      "WordPress",
      "Shopify",
      "WooCommerce",
      "Next.js",
      "React",
      "Node.js",
      "PHP / Laravel"
    ]
  },
  {
    title: "Business Tools",
    platforms: [
      "Zoom",
      "Canva / Adobe",
      "Meta Business Suite",
      "Google Analytics",
      "Seller Dashboards"
    ]
  }
]

const PlatformsSection = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <section className="relative py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm overflow-hidden">
      {/* Background bubbles with brand colors */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-[#b5cc00]/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#7b2fbe]/10 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-[#b5cc00]/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 left-20 w-56 h-56 bg-[#7b2fbe]/10 rounded-full blur-2xl animate-float-delayed"></div>
      
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#b5cc00]/10 rounded-full -ml-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#7b2fbe]/10 rounded-full -mr-48 -mb-48 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Intro */}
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
            Platforms <span className="text-[#b5cc00] relative inline-block">We Work On
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#b5cc00]/30 rounded-full"></span>
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-[#0d0d0d]/80 max-w-3xl mx-auto leading-relaxed"
          >
            We master over 50+ platforms across e-commerce, social media, advertising, 
            development, and business tools to deliver comprehensive digital solutions.
          </motion.p>
        </motion.div>

        {/* Platform Cards - Square Shape with Grid Tags */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {platformGroups.map((group, groupIndex) => (
            <motion.div
              key={groupIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              whileHover={{ y: -3 }}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-[#b5cc00]/10 to-[#7b2fbe]/10 px-5 py-3 border-b border-[#b5cc00]/20">
                <h3 className="text-base md:text-lg font-bold text-[#0d0d0d]">
                  {group.title}
                </h3>
              </div>
              
              {/* Card Body with platform tags in grid layout - 2 or 3 columns */}
              <div className="p-5 flex-grow">
                <div className={`grid grid-cols-2 gap-2 ${
                  group.platforms.length <= 4 ? 'grid-rows-' + Math.ceil(group.platforms.length / 2) : ''
                }`}>
                  {group.platforms.map((platform, platIndex) => (
                    <span
                      key={platIndex}
                      className="inline-flex items-center px-2 py-1.5 rounded-md text-xs font-medium bg-gray-50 text-[#0d0d0d]/80 border border-gray-200 hover:border-[#b5cc00]/50 hover:bg-[#b5cc00]/5 transition-all duration-200 text-center justify-center whitespace-nowrap overflow-hidden text-ellipsis"
                      title={platform}
                    >
                      {platform.length > 20 ? platform.substring(0, 18) + '...' : platform}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-[#b5cc00]/10 via-white to-[#7b2fbe]/10 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">50+</div>
                <div className="text-xs md:text-sm text-[#0d0d0d]/60">Platforms Mastered</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">15+</div>
                <div className="text-xs md:text-sm text-[#0d0d0d]/60">E-Commerce Platforms</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">8+</div>
                <div className="text-xs md:text-sm text-[#0d0d0d]/60">Social Networks</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#b5cc00]">7+</div>
                <div className="text-xs md:text-sm text-[#0d0d0d]/60">Tech Stacks</div>
              </div>
            </div>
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

        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 7s ease-in-out infinite;
        }

        .animate-float {
          animation: float 12s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 14s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

export default PlatformsSection


