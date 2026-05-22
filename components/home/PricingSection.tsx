'use client'

interface PricingTier {
  name: string
  price: string
  period: string
  pitch: string
  features: string[]
  popular?: boolean
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: 'PKR 25,000',
    period: '/mo',
    pitch:
      "'Launch Your Digital Presence' — Perfect for new businesses, solo founders, and small brands ready to get online.",
    features: [
      '15 posts/month',
      '1 store setup',
      'Basic branding',
      'DM management',
      '1 video edit',
      'Monthly report',
      'WhatsApp support',
    ],
  },
  {
    name: 'Growth',
    price: 'PKR 55,000',
    period: '/mo',
    pitch: `'Scale What's Working' — For businesses ready to grow fast.`,
    features: [
      '30 posts/month',
      '3 e-commerce stores',
      'Full brand identity',
      'Ads management (budget separate)',
      '4 videos/month',
      'Landing page / website',
      'Dashboard system',
      'KPI reports + strategy call',
    ],
    popular: true,
  },
  {
    name: 'Professional',
    price: 'PKR 100,000',
    period: '/mo',
    pitch:
      "'Dominate Your Market' — For serious brands ready to become the undisputed #1 in their niche.",
    features: [
      '30+ creatives',
      'Multi-marketplace presence',
      'Custom website + store',
      'Ads (Meta + TikTok)',
      '8 videos/month',
      'Full branding + packaging',
      'Dedicated manager',
      'Weekly updates + reports',
      '24/7 support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    pitch:
      "'Built Around Your Business' — Custom strategies for multi-brand companies and international scaling. Let's Talk →",
    features: [
      'Dedicated team',
      'Multi-brand management',
      'International scaling',
      'Advanced ads strategy',
      'Custom development & integrations',
    ],
  },
]

const addOns = [
  { name: 'Extra platform', price: 'PKR 5,000/month' },
  { name: 'Video edit', price: 'PKR 3,000' },
  { name: 'Extra posts', price: 'PKR 500/post' },
  { name: 'Website setup', price: 'PKR 30,000–80,000' },
  { name: 'Logo/brand kit', price: 'PKR 10,000–20,000' },
  { name: 'Ads-only management', price: 'Custom' },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="py-8 md:py-12 lg:py-16 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#A376FF]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#8C52FF]/10 rounded-full blur-3xl"></div>
      <div className="absolute top-40 left-40 w-48 h-48 bg-[#A2B52A]/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-40 right-40 w-56 h-56 bg-[#A376FF]/10 rounded-full blur-2xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-4 md:mb-16">
          <div className="bg-gradient-to-r from-[#8C52FF]/8 to-[#A2B52A]/6 rounded-3xl p-8 md:p-10 max-w-4xl mx-auto border border-[#8C52FF]/2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3A3A3A] mb-3">
              Pick Your Growth Plan —{' '}
              <span className="text-[#8C52FF]">No Hidden Fees. Ever.</span>
            </h2>

            <p className="text-lg md:text-xl mt-4 text-[#3A3A3A]/70 max-w-2xl mx-auto leading-relaxed">
              Every plan includes real human experts working on your brand. Not bots. Not interns. Professionals.
            </p>

            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="w-2 h-2 rounded-full bg-[#8C52FF]/40"></span>
              <span className="w-8 h-1 rounded-full bg-gradient-to-r from-[#8C52FF]/40 to-[#A2B52A]/40"></span>
              <span className="w-2 h-2 rounded-full bg-[#A2B52A]/40"></span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {pricingTiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-6 flex flex-col ${
                tier.popular
                  ? 'bg-gradient-to-br from-[#8C52FF] to-[#A376FF] text-white lg:scale-105 z-10 shadow-xl'
                  : 'bg-[#f8f9fa] border border-[#8C52FF]/10'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 z-10 w-[calc(100%-1rem)] max-w-[280px] -translate-x-1/2 bg-[#B5CC00] px-2 py-1.5 text-center text-[10px] font-bold leading-tight text-black sm:text-xs">
                  MOST POPULAR — 60% of our clients choose this.
                </div>
              )}

              <div className="text-center mb-4">
                <h3 className={`text-xl font-bold mb-2 ${tier.popular ? 'text-white' : 'text-[#8C52FF]'}`}>
                  {tier.name}
                </h3>
                <div className={`text-3xl font-bold ${tier.popular ? 'text-white' : 'text-[#0d0d0d]'}`}>
                  {tier.price}
                  <span className={`text-sm font-normal ${tier.popular ? 'text-white/80' : 'text-[#3A3A3A]/60'}`}>
                    {tier.period}
                  </span>
                </div>
                <p className={`mt-2 text-xs leading-snug sm:text-sm ${tier.popular ? 'text-white/90' : 'text-[#3A3A3A]/75'}`}>
                  {tier.pitch}
                </p>
              </div>

              <div className="flex-1">
                <div className={`h-px mb-4 ${tier.popular ? 'bg-white/20' : 'bg-[#8C52FF]/20'}`}></div>
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.popular ? 'text-white' : 'text-[#B5CC00]'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className={`text-sm ${tier.popular ? 'text-white/90' : 'text-[#3A3A3A]/80'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`mt-6 w-full py-4 px-6 rounded-xl text-center font-bold text-base transition-all duration-300 ${
                  tier.popular
                    ? 'bg-white text-[#8C52FF] hover:bg-[#B5CC00] hover:text-black shadow-lg'
                    : 'bg-[#0d0d0d] text-white hover:bg-[#8C52FF] hover:shadow-lg'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        <p className="mb-10 mt-2 max-w-4xl mx-auto border border-[#8C52FF]/20 bg-[#f8f9fa] px-4 py-4 text-center text-sm leading-relaxed text-[#3A3A3A]/85 md:text-base md:leading-relaxed rounded-2xl">
          No long-term lock-in on Starter plans. Cancel anytime with 30 days notice.{' '}
          <span className="text-[#8C52FF]/40">|</span> Not sure which plan fits you? WhatsApp us — we&apos;ll tell you
          exactly what you need. Honestly.
        </p>

        <div className="bg-[#f8f9fa] rounded-3xl p-8 md:p-10 border border-[#8C52FF]/10">
          <h3 className="text-2xl font-bold text-center text-[#3A3A3A] mb-8">
            Add-Ons <span className="text-[#8C52FF]">(Optional Services)</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 border border-[#8C52FF]/10 text-center hover:border-[#8C52FF]/30 transition-all duration-300"
              >
                <p className="text-sm font-semibold text-[#3A3A3A] mb-1">{addon.name}</p>
                <p className="text-xs text-[#8C52FF] font-bold">{addon.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}