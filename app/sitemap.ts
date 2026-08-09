import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://hotelroyalgangapalace.com';

  const routes = [
    '',
    '/about',
    '/rooms',
    '/amenities',
    '/haridwar',
    '/gallery',
    '/dining',
    '/location',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
