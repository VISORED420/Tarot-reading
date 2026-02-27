import { MetadataRoute } from 'next';
import { getAllCards } from '../data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mystictarot.com';

  const cardPages = getAllCards().map((card) => ({
    url: `${baseUrl}/card/${card.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/reading/single`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reading/three-card`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reading/celtic-cross`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...cardPages,
  ];
}
