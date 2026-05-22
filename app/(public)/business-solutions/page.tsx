import type { Metadata } from 'next'
import Link from "next/link"
import {
  ArrowRight,
  Lightbulb,
  Target,
  Rocket,
  TrendingUp,
  Users,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  ShoppingCart,
  Briefcase,
  Code,
  Megaphone,
  Zap,
  Building,
  Link as LinkIcon,
  Star,
  Award,
  BarChart3,
  Globe,
  Smartphone,
  PiggyBank,
  Heart,
  Shield,
} from "lucide-react"

const problems = [
  {
    title: "You Have Drive. You Need Direction.",
    description:
      "You have passion and energy but can't identify the right business that matches your skills, capital, and the current market. We map it for you.",
    icon: Lightbulb,
  },
  {
    title: "You've Tried Before. This Time Will Be Different.",
    description:
      "Past attempts failed from poor planning, weak marketing, or no strategy. We give you the exact blueprint that works — built around your specific situation.",
    icon: AlertTriangle,
  },
  {
    title: "Zero Capital Is Not Zero Opportunity.",
    description:
      "You want to start but don't have funds for traditional models. We'll show you exactly which businesses you can start right now — with minimal or zero investment.",
    icon: PiggyBank,
  },
  {
    title: "You're Open. But You're Not Growing.",
    description:
      "You have an online business that isn't generating the revenue it should be. We audit it, fix it, and scale it. Guaranteed improvement — or we don't stop working.",
    icon: TrendingUp,
  },
  {
    title: "We Cut Through the Noise — For You.",
    description:
      "Too many platforms, strategies, and tools. You don't know where to start. We simplify everything into one clear plan and execute it, step by step.",
    icon: Target,
  },
  {
    title: "Great Ideas Don't Need Tech Skills — They Need the Right Team.",
    description:
      "You have the vision. We have the developers, designers, and marketers. Together, nothing stops you.",
    icon: Code,
  },
]

const solutions = [
  {
    title: "Complete Business Strategy",
    description: "We provide end-to-end business planning from market research to launch strategy, ensuring your business has a solid foundation.",
    icon: Target,
  },
  {
    title: "Professional Branding & Design",
    description: "Create a compelling brand identity that attracts customers and builds trust in your market.",
    icon: Star,
  },
  {
    title: "Digital Product Development",
    description: "Build modern websites, apps, and digital tools that convert visitors into customers and automate your business.",
    icon: Code,
  },
  {
    title: "Growth Marketing Systems",
    description: "Implement proven marketing strategies that drive traffic, generate leads, and increase revenue consistently.",
    icon: Megaphone,
  },
  {
    title: "Business Scaling Support",
    description: "Help you expand your business with automation, team building, and systems that support sustainable growth.",
    icon: TrendingUp,
  },
  {
    title: "Ongoing Business Support",
    description: "Continuous guidance and optimization to ensure your business keeps growing and adapting to market changes.",
    icon: Shield,
  },
]

const roadmap = [
  {
    step: "01",
    title: "Find Your Million-Rupee Idea",
    description:
      "We research the market, validate your concept against real demand, and confirm it has the legs to generate real income before you invest a single rupee.",
    icon: Lightbulb,
    color: "from-blue-500 to-cyan-500",
  },
  {
    step: "02",
    title: "Build Your Battle Plan",
    description:
      "A comprehensive business plan — target market defined, competitive positioning set, revenue model built. You know exactly where you're going before you take a step.",
    icon: Target,
    color: "from-purple-500 to-pink-500",
  },
  {
    step: "03",
    title: "Look Like a Leader Before You Launch",
    description:
      "We create a brand identity that makes you look established, trustworthy, and premium — so customers say 'yes' before they've even heard your pitch.",
    icon: Star,
    color: "from-orange-500 to-red-500",
  },
  {
    step: "04",
    title: "Build the Digital Engine That Runs Your Business",
    description:
      "Your website, app, store, or platform — built by our engineers using modern technology, designed to convert, and built to scale.",
    icon: Code,
    color: "from-green-500 to-emerald-500",
  },
  {
    step: "05",
    title: "Go Live. Get Customers. Fast.",
    description:
      "We execute a strategic launch — social media, ads, content, outreach — with the single goal of getting you revenue in the shortest time possible.",
    icon: Rocket,
    color: "from-indigo-500 to-purple-500",
  },
  {
    step: "06",
    title: "Build the Machine That Keeps Growing",
    description:
      "Automation, systems, team structure, new platforms — we set up everything you need to scale beyond the launch and build a business that grows while you sleep.",
    icon: TrendingUp,
    color: "from-lime-500 to-green-500",
  },
]

const businessTypes = [
  {
    title: "eCommerce Store",
    description: "Online retail business selling physical or digital products with automated fulfillment.",
    icon: ShoppingCart,
    features: ["Product Catalog", "Payment Integration", "Inventory Management", "Shipping Automation"],
  },
  {
    title: "Service-Based Business",
    description: "Offer professional services like consulting, coaching, or freelance work with online booking.",
    icon: Briefcase,
    features: ["Service Booking", "Client Management", "Payment Processing", "Automated Scheduling"],
  },
  {
    title: "Digital Products",
    description: "Create and sell digital products like courses, ebooks, software, or membership sites.",
    icon: Smartphone,
    features: ["Content Delivery", "Membership Management", "Digital Downloads", "Subscription Billing"],
  },
  {
    title: "Marketing Agency",
    description: "Help other businesses grow with digital marketing, SEO, and advertising services.",
    icon: Megaphone,
    features: ["Client Portals", "Project Management", "Analytics Dashboard", "Lead Generation"],
  },
  {
    title: "Tech Startup",
    description: "Build innovative software solutions, SaaS products, or technology-driven businesses.",
    icon: Zap,
    features: ["Product Development", "User Analytics", "Scalable Architecture", "Market Validation"],
  },
  {
    title: "Local Business",
    description: "Enhance local businesses with online presence, booking systems, and customer management.",
    icon: Building,
    features: ["Local SEO", "Online Booking", "Customer Reviews", "Loyalty Programs"],
  },
  {
    title: "Affiliate Business",
    description: "Build income through affiliate marketing, product reviews, and recommendation networks.",
    icon: LinkIcon,
    features: ["Affiliate Tracking", "Content Management", "Commission Analytics", "Partner Networks"],
  },
]

const userSituations = [
  {
    title: "Have Investment, Need Business Idea",
    description: "You have capital to invest but need guidance on profitable business opportunities that match current market trends.",
    solutions: [
      "Market research for high-demand opportunities",
      "Business idea validation and feasibility analysis",
      "Investment allocation strategy",
      "Risk assessment and mitigation planning",
    ],
    icon: DollarSign,
  },
  {
    title: "Online Business Not Working",
    description: "Your existing online business isn't generating revenue or attracting customers despite your efforts.",
    solutions: [
      "Business strategy audit and optimization",
      "Website and user experience improvements",
      "Marketing campaign redesign",
      "Conversion rate optimization",
    ],
    icon: AlertTriangle,
  },
  {
    title: "No Investment, Want to Start",
    description: "You want to start a business but have limited funds - we'll show you low-cost and zero-investment opportunities.",
    solutions: [
      "Zero/low-cost business model identification",
      "Digital skill development guidance",
      "Free marketing strategies",
      "Bootstrap growth techniques",
    ],
    icon: Lightbulb,
  },
]

const benefits = [
  {
    title: "Rapid Business Growth",
    description: "Accelerate from idea to profitable business in months, not years, with proven systems and strategies.",
    icon: TrendingUp,
  },
  {
    title: "Increased Revenue",
    description: "Implement revenue-generating strategies that create multiple income streams and sustainable profits.",
    icon: DollarSign,
  },
  {
    title: "Customer Acquisition",
    description: "Attract and convert high-quality customers with professional marketing and optimized user experiences.",
    icon: Users,
  },
  {
    title: "Business Automation",
    description: "Streamline operations with automated systems, saving time and reducing manual work.",
    icon: Zap,
  },
  {
    title: "Professional Online Presence",
    description: "Build credibility with a modern, professional website and brand that stands out in your market.",
    icon: Globe,
  },
  {
    title: "Scalable Systems",
    description: "Create business systems that grow with you, supporting expansion and increased profitability.",
    icon: BarChart3,
  },
]

export const metadata: Metadata = {
  title: 'Business Solutions | Zayvora Tech — Ideas to Launch',
  description:
    'Turn your business idea into revenue with Zayvora Tech. We build, launch, and scale complete digital businesses for entrepreneurs and manufacturers across Pakistan.',
  openGraph: {
    title: 'Business Solutions | Zayvora Tech',
    description:
      'Turn your business idea into revenue with Zayvora Tech — full digital business infrastructure for entrepreneurs and manufacturers across Pakistan.',
    url: 'https://www.zayvoratech.com/business-solutions',
    siteName: 'Zayvora Tech',
    locale: 'en_US',
    type: 'website',
  },
}

export default function BusinessSolutionsPage() {
  return (
    <main className="relative overflow-hidden bg-[#07070d] text-white">
      {/* Background Elements */}
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-[#7B2FBE]/20 via-[#B5CC00]/10 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(181,204,0,0.1),_transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_rgba(123,47,190,0.1),_transparent_50%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-28 lg:px-8">
        {/* Hero Section */}
        <section className="text-center">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-4">
              <span className="inline-flex rounded-full border border-lime-400/40 bg-lime-400/10 px-6 py-2 text-sm font-semibold text-lime-200">
                From Idea to Income — We Build Your Entire Business Infrastructure
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Stop Starting. Start Succeeding.{' '}
                <span className="bg-gradient-to-r from-lime-400 to-[#B5CC00] bg-clip-text text-transparent">
                  We Build the Business You&apos;ve Been Trying to Launch.
                </span>
              </h1>
              <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
                Whether you have an idea, investment, or just burning ambition — Zayvora Tech turns it into a real,
                revenue-generating business. Not in years. In months.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-lime-400 to-[#B5CC00] px-8 py-4 text-lg font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-lime-400/25"
              >
                Start Your Business Journey
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
              <Link
                href="#roadmap"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-lime-400/50 hover:bg-white/10"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </section>

        {/* Problems Section */}
        <section className="mt-24">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-flex rounded-full border border-red-400/40 bg-red-400/10 px-6 py-2 text-sm font-semibold text-red-200">
              The Challenges
            </span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-[2rem] lg:leading-tight">
              Sound Familiar? These Are the Exact Reasons Most Businesses Never Take Off — And We Solve Every Single One.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem, index) => {
              const Icon = problem.icon
              return (
                <div
                  key={problem.title}
                  className="group rounded-2xl border border-red-400/20 bg-red-950/20 p-6 transition-all duration-300 hover:border-red-400/40 hover:bg-red-950/30 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20 text-red-400 group-hover:bg-red-500/30 transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">{problem.title}</h3>
                      <p className="text-sm leading-6 text-slate-400">{problem.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Solutions Section */}
        <section className="mt-24">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-flex rounded-full border border-lime-400/40 bg-lime-400/10 px-6 py-2 text-sm font-semibold text-lime-200">
              The Solution
            </span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Here&apos;s Exactly What We Do to Turn Your Business Idea Into Unstoppable Revenue.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <div
                  key={solution.title}
                  className="group rounded-2xl border border-lime-400/20 bg-lime-950/20 p-6 transition-all duration-300 hover:border-lime-400/40 hover:bg-lime-950/30 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-500/20 text-lime-400 group-hover:bg-lime-500/30 transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">{solution.title}</h3>
                      <p className="text-sm leading-6 text-slate-400">{solution.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Roadmap Section */}
        <section id="roadmap" className="mt-24">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-flex rounded-full border border-purple-400/40 bg-purple-400/10 px-6 py-2 text-sm font-semibold text-purple-200">
              Your Business Journey
            </span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Your Zero-to-Revenue Blueprint — In 6 Clear Steps
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-400">
              We have taken over 200 businesses from idea to income using this exact process. Here is how it works — and
              how it works for you.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-lime-500 hidden lg:block" />

            <div className="space-y-8">
              {roadmap.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={step.title} className="relative flex items-start gap-6">
                    {/* Step Number */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 border-2 border-slate-700 text-white font-bold text-lg flex-shrink-0">
                      {step.step}
                    </div>

                    {/* Content */}
                    <div className="flex-1 rounded-2xl border border-slate-700 bg-slate-900/50 p-6 backdrop-blur-sm">
                      <div className="flex items-start gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${step.color} text-white`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                          <p className="text-slate-400 leading-6">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Business Types Section */}
        <section className="mt-24">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-flex rounded-full border border-blue-400/40 bg-blue-400/10 px-6 py-2 text-sm font-semibold text-blue-200">
              Business Models
            </span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Choose Your Business Type
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-400">
              We help you build any type of business. Here are the most popular and profitable business models we specialize in.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {businessTypes.map((type, index) => {
              const Icon = type.icon
              return (
                <div
                  key={type.title}
                  className="group rounded-2xl border border-slate-700 bg-slate-900/50 p-6 transition-all duration-300 hover:border-blue-400/40 hover:bg-slate-900/80 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{type.title}</h3>
                  </div>
                  <p className="text-sm text-slate-400 mb-4 leading-6">{type.description}</p>
                  <ul className="space-y-2">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-500">
                        <CheckCircle className="h-3 w-3 text-lime-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        {/* User Situations Section */}
        <section className="mt-24">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-flex rounded-full border border-orange-400/40 bg-orange-400/10 px-6 py-2 text-sm font-semibold text-orange-200">
              Tailored Solutions
            </span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Solutions for Your Specific Situation
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-400">
              No matter where you are in your business journey, we have specialized solutions to help you move forward.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {userSituations.map((situation, index) => {
              const Icon = situation.icon
              return (
                <div
                  key={situation.title}
                  className="rounded-2xl border border-slate-700 bg-slate-900/50 p-8 transition-all duration-300 hover:border-orange-400/40 hover:bg-slate-900/80"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{situation.title}</h3>
                  </div>
                  <p className="text-slate-400 mb-6 leading-6">{situation.description}</p>
                  <ul className="space-y-3">
                    {situation.solutions.map((solution, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                        <ArrowRight className="h-4 w-4 text-lime-400 mt-0.5 flex-shrink-0" />
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mt-24">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-flex rounded-full border border-green-400/40 bg-green-400/10 px-6 py-2 text-sm font-semibold text-green-200">
              The Results
            </span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              This Is What Happens to Businesses That Work With Zayvora Tech.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={benefit.title}
                  className="group rounded-2xl border border-slate-700 bg-slate-900/50 p-6 transition-all duration-300 hover:border-green-400/40 hover:bg-slate-900/80 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20 text-green-400 group-hover:bg-green-500/30 transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                      <p className="text-sm leading-6 text-slate-400">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="mt-24">
          <div className="rounded-3xl border border-lime-400/20 bg-gradient-to-br from-lime-950/30 via-slate-900/50 to-purple-950/30 p-8 lg:p-12 text-center">
            <div className="mx-auto max-w-3xl space-y-8">
              <div className="space-y-4">
                <span className="inline-flex rounded-full border border-lime-400/40 bg-lime-400/10 px-6 py-2 text-sm font-semibold text-lime-200">
                  Ready to Start?
                </span>
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Stop Dreaming About the Business You Want. Let&apos;s Build It — Together. Starting Now.
                </h2>
                <p className="text-lg text-slate-300 leading-8">
                  Every successful business started with one decision: to stop waiting and start doing. Make that decision
                  today.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-lime-400 to-[#B5CC00] px-8 py-4 text-lg font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-lime-400/25"
                >
                  Yes, I&apos;m Ready — Let&apos;s Build My Business
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
                <Link
                  href="#roadmap"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-lime-400/50 hover:bg-white/10"
                >
                  Learn More About the Process
                </Link>
              </div>

              <div className="border-t border-white/10 pt-8 text-center text-sm leading-relaxed text-slate-300 sm:text-base">
                <p>
                  500+ Businesses We&apos;ve Launched | 200+ Clients Who&apos;ve Hit 6-Figure Revenue | 98% Client
                  Satisfaction Rate
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
