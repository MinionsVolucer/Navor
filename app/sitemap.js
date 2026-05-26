import { siteConfig, marketingRoutes, institutionalRoutes } from '@/shared/config/site';

export default function sitemap() {
  const lastModified = new Date();

  const marketing = marketingRoutes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority,
  }));

  const institutional = institutionalRoutes.map(({ path }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency: 'yearly',
    priority: 0.5,
  }));

  return [...marketing, ...institutional];
}
