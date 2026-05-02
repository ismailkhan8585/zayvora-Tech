// import { CheckCircle2, Users, Layers, HeadphonesIcon, BarChart3, Globe, Wallet, Shield } from 'lucide-react'

// const advantages = [
//   {
//     icon: Layers,
//     title: 'All-In-One Solution',
//     description: 'From design to e-commerce to ads — one company handles everything.'
//   },
//   {
//     icon: Shield,
//     title: 'Lifetime Support',
//     description: 'We are a long-term partner, not a one-time vendor.'
//   },
//   {
//     icon: Users,
//     title: 'No Recruitment Needed',
//     description: 'Businesses save the cost of hiring a full digital team in-house.'
//   },
//   {
//     icon: Globe,
//     title: 'Multi-Platform Expertise',
//     description: 'We operate across 15+ platforms simultaneously for each client.'
//   },
//   {
//     icon: HeadphonesIcon,
//     title: 'Dedicated Account Manager',
//     description: 'Every client has a dedicated point of contact.'
//   },
//   {
//     icon: BarChart3,
//     title: 'Transparent Reporting',
//     description: 'Monthly reports on every KPI — followers, sales, ad ROI, traffic.'
//   },
//   {
//     icon: Globe,
//     title: 'Pakistan-Based & Global',
//     description: 'Deep understanding of the local market with global reach.'
//   },
//   {
//     icon: Wallet,
//     title: 'Affordable Retainer Model',
//     description: 'Pay one fee, get a full digital department.'
//   }
// ]

// export default function WhyChooseUs() {
//   return (
//     <section className="relative py-20 bg-gradient-to-b from-navy via-navy to-charcoal overflow-hidden">
//       <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiM4QzUyRkYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvZz48L3N2Zz4=')] opacity-30" />
      
//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
//             Why Choose <span className="text-brand-lime">Zayvora Tech</span>?
//           </h2>
//           <p className="text-steel text-lg max-w-3xl mx-auto">
//             In a crowded digital services market, Zayvora Tech stands apart through genuine commitment, comprehensive coverage, and a lifetime partnership model.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {advantages.map((item, index) => (
//             <div
//               key={index}
//               className="group relative bg-navy/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 hover:bg-navy hover:border-brand-lime/30 transition-all duration-300 hover:-translate-y-1"
//             >
//               <div className="absolute inset-0 bg-gradient-to-br from-brand-lime/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
              
//               <div className="relative">
//                 <div className="w-12 h-12 bg-brand-purple/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-lime/20 transition-colors duration-300">
//                   <item.icon className="w-6 h-6 text-brand-purple group-hover:text-brand-lime transition-colors duration-300" />
//                 </div>
                
//                 <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-brand-lime transition-colors duration-300">
//                   {item.title}
//                 </h3>
                
//                 <p className="text-steel text-sm leading-relaxed">
//                   {item.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-16 flex flex-wrap justify-center gap-4">
//           <div className="flex items-center gap-2 bg-navy/80 border border-primary/20 rounded-full px-4 py-2">
//             <CheckCircle2 className="w-5 h-5 text-brand-lime" />
//             <span className="text-white text-sm">100% Transparent</span>
//           </div>
//           <div className="flex items-center gap-2 bg-navy/80 border border-primary/20 rounded-full px-4 py-2">
//             <CheckCircle2 className="w-5 h-5 text-brand-lime" />
//             <span className="text-white text-sm">Proven Track Record</span>
//           </div>
//           <div className="flex items-center gap-2 bg-navy/80 border border-primary/20 rounded-full px-4 py-2">
//             <CheckCircle2 className="w-5 h-5 text-brand-lime" />
//             <span className="text-white text-sm">Dedicated Team</span>
//           </div>
//           <div className="flex items-center gap-2 bg-navy/80 border border-primary/20 rounded-full px-4 py-2">
//             <CheckCircle2 className="w-5 h-5 text-brand-lime" />
//             <span className="text-white text-sm">Scalable Solutions</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }



'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Layers, Users, HeadphonesIcon, BarChart3, Globe, Wallet, Shield } from 'lucide-react'

const advantages = [
  {
    icon: Layers,
    title: 'All-In-One Solution',
    description: 'From design to e-commerce to ads — one company handles everything.'
  },
  {
    icon: Shield,
    title: 'Lifetime Support',
    description: 'We are a long-term partner, not a one-time vendor.'
  },
  {
    icon: Users,
    title: 'No Recruitment Needed',
    description: 'Businesses save the cost of hiring a full digital team in-house.'
  },
  {
    icon: Globe,
    title: 'Multi-Platform Expertise',
    description: 'We operate across 15+ platforms simultaneously for each client.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated Account Manager',
    description: 'Every client has a dedicated point of contact.'
  },
  {
    icon: BarChart3,
    title: 'Transparent Reporting',
    description: 'Monthly reports on every KPI — followers, sales, ad ROI, traffic.'
  },
  {
    icon: Globe,
    title: 'Pakistan-Based & Global',
    description: 'Deep understanding of the local market with global reach.'
  },
  {
    icon: Wallet,
    title: 'Affordable Retainer Model',
    description: 'Pay one fee, get a full digital department.'
  }
]

export default function WhyChooseUs() {
  return (
    <section className="relative py-16 md:py-24 lg:py-28 bg-white/10 backdrop-blur-sm overflow-hidden">
      {/* Background bubbles with brand colors - matching projects section */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#b5cc00]/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#7b2fbe]/10 rounded-full blur-3xl animate-pulse-slower"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#b5cc00]/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#7b2fbe]/10 rounded-full blur-2xl animate-float-delayed"></div>
      
      {/* Background decoration matching projects section */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7b2fbe]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b5cc00]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Intro - matching projects section style */}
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
            Why Choose <span className="text-[#b5cc00] relative inline-block">Zayvora Tech?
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
            In a crowded digital services market, Zayvora Tech stands apart through genuine commitment, 
            comprehensive coverage, and a lifetime partnership model.
          </motion.p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Icon container - matching projects section card style */}
              <div className="w-12 h-12 bg-[#7b2fbe]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#b5cc00]/10 transition-colors duration-300">
                <item.icon className="w-6 h-6 text-[#7b2fbe] group-hover:text-[#b5cc00] transition-colors duration-300" />
              </div>
              
              <h3 className="text-lg font-semibold text-[#0d0d0d] mb-2 group-hover:text-[#b5cc00] transition-colors duration-300">
                {item.title}
              </h3>
              
              <p className="text-[#0d0d0d]/60 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA / Trust Badges - matching projects section CTA style */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-[#f8f9fa] rounded-3xl p-6 md:p-8 max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {['100% Transparent', 'Proven Track Record', 'Dedicated Team', 'Scalable Solutions'].map((badge, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#b5cc00]" />
                  <span className="text-[#0d0d0d]/80 text-sm font-medium">{badge}</span>
                </div>
              ))}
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