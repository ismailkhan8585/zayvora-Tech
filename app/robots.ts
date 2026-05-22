import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/blog', '/services', '/projects', '/about', '/contact', '/founder', '/case-studies', '/testimonials', '/pricing', '/faq'],
        disallow: ['/admin', '/api', '/auth', '/.next'],
        crawlDelay: 1,
      },
      {
        userAgent: 'AdsBot-Google',
        allow: '/',
      },
      {
        userAgent: 'GPTBot',
        disallow: '/',
      },
      {
        userAgent: 'ChatGPT-User',
        disallow: '/',
      },
    ],
    sitemap: 'https://www.zayvoratech.com/sitemap.xml',
    host: 'https://www.zayvoratech.com',
  }
}
