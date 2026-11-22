import type { MetadataRoute } from 'next';
import { projects } from '@/content/projets';
import { SITE_URL } from '@/lib/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, priority: 1 },
    { url: `${SITE_URL}/tarifs`, lastModified, priority: 0.9 },
    { url: `${SITE_URL}/comment-je-travaille`, lastModified, priority: 0.9 },
    { url: `${SITE_URL}/projets`, lastModified, priority: 0.9 },
    ...projects.map((project) => ({
      url: `${SITE_URL}/projets/${project.slug}`,
      lastModified,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/parcours`, lastModified, priority: 0.6 },
    { url: `${SITE_URL}/assistant`, lastModified, priority: 0.5 },
    { url: `${SITE_URL}/mentions-legales`, lastModified, priority: 0.2 },
  ];
}
