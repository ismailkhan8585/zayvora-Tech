import { PrismaClient, Role, MessageStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database with Zayvora Tech data...')

  // Create admin user with provided credentials
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'zayvorastore5@gmail.com' },
    update: {},
    create: {
      email: 'zayvorastore5@gmail.com',
      password: hashedPassword,
      name: 'Admin User',
      role: Role.ADMIN,
    },
  })

  // Create hero slides for company
  const heroSlides = await Promise.all([
    prisma.heroSlide.upsert({
      where: { id: 'hero-1' },
      update: {},
      create: {
        id: 'hero-1',
        title: 'Transform Your Digital Vision Into Reality',
        subtitle: 'Your Business. Our Obsession.',
        description: 'We deliver cutting-edge IT solutions that empower businesses to thrive in the digital age',
        imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80',
        buttonText: 'Get Started',
        buttonLink: '/contact',
        active: true,
        order: 1,
      },
    }),
    prisma.heroSlide.upsert({
      where: { id: 'hero-2' },
      update: {},
      create: {
        id: 'hero-2',
        title: 'Custom Web Development Solutions',
        subtitle: 'Building the Future of Web',
        description: 'Professional websites and web applications tailored to your business needs',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
        buttonText: 'Our Services',
        buttonLink: '/services',
        active: true,
        order: 2,
      },
    }),
    prisma.heroSlide.upsert({
      where: { id: 'hero-3' },
      update: {},
      create: {
        id: 'hero-3',
        title: 'Mobile Apps That Engage',
        subtitle: 'Reach Your Customers Anywhere',
        description: 'Native and cross-platform mobile applications for iOS and Android',
        imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80',
        buttonText: 'Contact Us',
        buttonLink: '/contact',
        active: true,
        order: 3,
      },
    }),
  ])

  // Create IT services for company
  const services = await Promise.all([
    prisma.service.upsert({
      where: { id: 'service-1' },
      update: {},
      create: {
        id: 'service-1',
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies. We create responsive, scalable, and secure web solutions tailored to your business needs.',
        shortDescription: 'Custom websites & web apps',
        icon: 'fa-code',
        features: ['Custom Websites', 'Web Applications', 'E-commerce Solutions', 'CMS Development'],
        active: true,
        order: 1,
      },
    }),
    prisma.service.upsert({
      where: { id: 'service-2' },
      update: {},
      create: {
        id: 'service-2',
        title: 'App Development',
        description: 'Native and cross-platform mobile applications for iOS and Android. We build user-friendly apps that engage your customers and streamline business operations.',
        shortDescription: 'iOS & Android apps',
        icon: 'fa-mobile-alt',
        features: ['iOS Development', 'Android Development', 'Cross-platform Apps', 'App Maintenance'],
        active: true,
        order: 2,
      },
    }),
    prisma.service.upsert({
      where: { id: 'service-3' },
      update: {},
      create: {
        id: 'service-3',
        title: 'UI/UX Design',
        description: 'User-centered design that creates seamless digital experiences. Our design team crafts intuitive interfaces that delight users and drive engagement.',
        shortDescription: 'User-centered design',
        icon: 'fa-paint-brush',
        features: ['UI Design', 'UX Research', 'Wireframing', 'Prototyping'],
        active: true,
        order: 3,
      },
    }),
    prisma.service.upsert({
      where: { id: 'service-4' },
      update: {},
      create: {
        id: 'service-4',
        title: 'Cloud Solutions',
        description: 'Cloud migration, infrastructure setup, and management services. We help businesses leverage the power of cloud computing for scalability and cost-efficiency.',
        shortDescription: 'Cloud computing services',
        icon: 'fa-cloud',
        features: ['Cloud Migration', 'AWS/Azure/GCP', 'Cloud Security', 'DevOps'],
        active: true,
        order: 4,
      },
    }),
    prisma.service.upsert({
      where: { id: 'service-5' },
      update: {},
      create: {
        id: 'service-5',
        title: 'IT Consulting',
        description: 'Strategic technology advice and digital transformation consulting. We help businesses identify opportunities and implement effective IT solutions.',
        shortDescription: 'Strategic tech advice',
        icon: 'fa-lightbulb',
        features: ['Digital Strategy', 'Technology Audit', 'Process Automation', 'IT Roadmapping'],
        active: true,
        order: 5,
      },
    }),
    prisma.service.upsert({
      where: { id: 'service-6' },
      update: {},
      create: {
        id: 'service-6',
        title: 'Software Maintenance',
        description: 'Ongoing support and maintenance for your software applications. We ensure your systems remain secure, updated, and performing optimally.',
        shortDescription: 'Ongoing support & updates',
        icon: 'fa-tools',
        features: ['Bug Fixes', 'Security Updates', 'Performance Optimization', 'Feature Enhancements'],
        active: true,
        order: 6,
      },
    }),
  ])

  // Create sample projects
  const projects = await Promise.all([
    prisma.project.upsert({
      where: { id: 'project-1' },
      update: {},
      create: {
        id: 'project-1',
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with payment integration, inventory management, and admin dashboard. Built with modern technologies for optimal performance and user experience.',
        clientName: 'Retail Co.',
        category: 'E-commerce',
        technology: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
        imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/example/project',
        featured: true,
        active: true,
        order: 1,
      },
    }),
    prisma.project.upsert({
      where: { id: 'project-2' },
      update: {},
      create: {
        id: 'project-2',
        title: 'Healthcare Management System',
        description: 'Comprehensive healthcare management system with patient records, appointment scheduling, and billing. Features include secure data handling and HIPAA compliance.',
        clientName: 'HealthPlus Clinic',
        category: 'Web Development',
        technology: ['React', 'Python', 'Django', 'PostgreSQL'],
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
        liveUrl: 'https://example.com',
        githubUrl: null,
        featured: true,
        active: true,
        order: 2,
      },
    }),
    prisma.project.upsert({
      where: { id: 'project-3' },
      update: {},
      create: {
        id: 'project-3',
        title: 'Real Estate Portal',
        description: 'Modern real estate platform with property listings, advanced search, and virtual tours. Includes agent dashboards and lead management system.',
        clientName: 'PropertyFinder',
        category: 'Web Development',
        technology: ['Next.js', 'TypeScript', 'MongoDB', 'AWS'],
        imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/example/project',
        featured: true,
        active: true,
        order: 3,
      },
    }),
    prisma.project.upsert({
      where: { id: 'project-4' },
      update: {},
      create: {
        id: 'project-4',
        title: 'Mobile Banking App',
        description: 'Secure mobile banking application with features like fund transfers, bill payments, and transaction history. Built with React Native for iOS and Android.',
        clientName: 'FinanceBank',
        category: 'Mobile App',
        technology: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
        imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
        liveUrl: 'https://example.com',
        githubUrl: null,
        featured: false,
        active: true,
        order: 4,
      },
    }),
  ])

  // Create stats for company
  const stats = await Promise.all([
    prisma.stat.upsert({
      where: { id: 'stat-1' },
      update: {},
      create: {
        id: 'stat-1',
        label: 'Projects Completed',
        value: '500+',
        icon: 'fa-project-diagram',
        active: true,
        order: 1,
      },
    }),
    prisma.stat.upsert({
      where: { id: 'stat-2' },
      update: {},
      create: {
        id: 'stat-2',
        label: 'Happy Clients',
        value: '200+',
        icon: 'fa-users',
        active: true,
        order: 2,
      },
    }),
    prisma.stat.upsert({
      where: { id: 'stat-3' },
      update: {},
      create: {
        id: 'stat-3',
        label: 'Team Members',
        value: '50+',
        icon: 'fa-user-tie',
        active: true,
        order: 3,
      },
    }),
    prisma.stat.upsert({
      where: { id: 'stat-4' },
      update: {},
      create: {
        id: 'stat-4',
        label: 'Years Experience',
        value: '10+',
        icon: 'fa-calendar-alt',
        active: true,
        order: 4,
      },
    }),
  ])

  // Create team members for company
  const teamMembers = await Promise.all([
    prisma.teamMember.upsert({
      where: { id: 'team-1' },
      update: {},
      create: {
        id: 'team-1',
        name: 'Ahmed Al-Rashid',
        role: 'CEO & Founder',
        bio: 'Visionary leader with 15+ years of experience in IT and digital transformation.',
        phone: '+923235517140',
        whatsapp: '+923235517140',
        linkedin: 'linkedin.com/ahmedalrashid',
        email: 'ahmed@zayvora.tech',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
        skills: ['Leadership', 'Strategy', 'Business Development'],
        active: true,
        order: 1,
      },
    }),
    prisma.teamMember.upsert({
      where: { id: 'team-2' },
      update: {},
      create: {
        id: 'team-2',
        name: 'Fatima Al-Saud',
        role: 'CTO',
        bio: 'Technology expert specializing in cloud architecture and enterprise solutions.',
        phone: '+923235517140',
        whatsapp: '+923235517140',
        linkedin: 'linkedin.com/fatimaalsaud',
        email: 'fatima@zayvora.tech',
        imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&h=400&q=80',
        skills: ['Cloud Architecture', 'System Design', 'Team Leadership'],
        active: true,
        order: 2,
      },
    }),
    prisma.teamMember.upsert({
      where: { id: 'team-3' },
      update: {},
      create: {
        id: 'team-3',
        name: 'Mohammed Al-Ghamdi',
        role: 'Lead Developer',
        bio: 'Full-stack developer with expertise in modern web technologies and frameworks.',
        phone: '+923235517140',
        whatsapp: '+923235517140',
        github: 'github.com/mohammedalghamdi',
        email: 'mohammed@zayvora.tech',
        imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80',
        skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
        active: true,
        order: 3,
      },
    }),
    prisma.teamMember.upsert({
      where: { id: 'team-4' },
      update: {},
      create: {
        id: 'team-4',
        name: 'Sara Al-Otaibi',
        role: 'UI/UX Designer',
        bio: 'Creative designer passionate about creating beautiful and functional user experiences.',
        phone: '+923235517140',
        whatsapp: '+923235517140',
        linkedin: 'linkedin.com/saraalotaibi',
        email: 'sara@zayvora.tech',
        imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80',
        skills: ['UI Design', 'UX Research', 'Figma', 'Adobe XD'],
        active: true,
        order: 4,
      },
    }),
  ])

  // Create sample contact messages
  const contactMessages = await Promise.all([
    prisma.contactMessage.upsert({
      where: { id: 'contact-1' },
      update: {},
      create: {
        id: 'contact-1',
        name: 'Khalid Al-Farraj',
        phone: '+923235517140',
        email: 'khalid.farraj@example.com',
        company: 'Al-Farraj Construction',
        service: 'Web Development',
        message: 'We need a corporate website for our construction company. Please provide pricing and timeline.',
        status: MessageStatus.PENDING,
      },
    }),
    prisma.contactMessage.upsert({
      where: { id: 'contact-2' },
      update: {},
      create: {
        id: 'contact-2',
        name: 'Omar Al-Harbi',
        phone: '+923235517140',
        email: 'omar.harbi@example.com',
        company: 'TechStart Arabia',
        service: 'App Development',
        message: 'Looking for a mobile app for our startup. Need iOS and Android versions.',
        status: MessageStatus.CONTACTED,
      },
    }),
    prisma.contactMessage.upsert({
      where: { id: 'contact-3' },
      update: {},
      create: {
        id: 'contact-3',
        name: 'Layla Al-Mansour',
        phone: '+923235517140',
        email: 'layla.mansour@example.com',
        company: 'Mansour Retail',
        service: 'IT Consulting',
        message: 'Interested in digital transformation consulting for our retail business.',
        status: MessageStatus.PENDING,
      },
    }),
  ])

  console.log('Zayvora Tech data seeded successfully!')
  console.log({
    admin: admin.email,
    heroSlides: heroSlides.length,
    services: services.length,
    projects: projects.length,
    stats: stats.length,
    teamMembers: teamMembers.length,
    contactMessages: contactMessages.length,
  })
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
