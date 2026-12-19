import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';
import { BLOG_POSTS } from '@/content/blogData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const now = new Date();

  const coreRoutes = [
    { url: `${baseUrl}`, priority: 1.0, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/download`, priority: 0.9, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/features`, priority: 0.9, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/how-it-works`, priority: 0.85, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/explore`, priority: 0.85, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/stays`, priority: 0.9, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/rides`, priority: 0.9, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/parking`, priority: 0.9, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/trip-planner`, priority: 0.85, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/about`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/faq`, priority: 0.85, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/blog`, priority: 0.85, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/contact`, priority: 0.75, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/support`, priority: 0.75, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/community-guidelines`, priority: 0.6, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/privacy`, priority: 0.5, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/terms`, priority: 0.5, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/cookies`, priority: 0.4, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/disclaimer`, priority: 0.5, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/editorial-policy`, priority: 0.4, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/account-deletion`, priority: 0.4, changeFrequency: 'monthly' as const },
  ].map((route) => ({
    ...route,
    lastModified: now,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...coreRoutes, ...blogRoutes];
}
