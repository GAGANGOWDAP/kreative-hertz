import { MetadataRoute } from 'next'
import { servicesData, articles } from '@/content'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const isGithubPages =
    process.env.GITHUB_PAGES === 'true' || process.env.GITHUB_ACTIONS === 'true'
  const baseUrl = isGithubPages
    ? 'https://gagangowdap.github.io/kreative-hertz'
    : 'https://kreativehertz.in'

  const now = new Date()

  // 1. Core High-Priority Pages
  const coreRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/services/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/wealth-architect/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/life-strategist/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/knowledge-hub/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/book-session/', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/contact/', priority: 0.85, changeFrequency: 'weekly' as const }
  ]

  // 2. Service Category Hubs
  const categoryRoutes = [
    '/services/insurance/',
    '/services/investments/',
    '/services/loans/',
    '/services/real-estate/'
  ].map((cat) => ({
    path: cat,
    priority: 0.85,
    changeFrequency: 'weekly' as const
  }))

  // 3. Informational & Company Pages
  const companyRoutes = [
    '/about/',
    '/about/story/',
    '/about/founder/',
    '/about/philosophy/',
    '/about/approach/',
    '/community/',
    '/products/',
    '/faq/',
    '/privacy/',
    '/terms/',
    '/disclaimer/'
  ].map((route) => ({
    path: route,
    priority: 0.7,
    changeFrequency: 'monthly' as const
  }))

  // 4. 15 Detailed Financial Services
  const serviceRoutes = servicesData.map((service) => ({
    path: `/services/${service.id}/`,
    priority: 0.8,
    changeFrequency: 'monthly' as const
  }))

  // 5. 5 Featured Knowledge Hub Research Articles
  const articleRoutes = articles.map((article) => ({
    path: `/knowledge-hub/${article.slug}/`,
    priority: 0.8,
    changeFrequency: 'monthly' as const
  }))

  const allEntries = [
    ...coreRoutes,
    ...categoryRoutes,
    ...serviceRoutes,
    ...articleRoutes,
    ...companyRoutes
  ]

  return allEntries.map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority
  }))
}
