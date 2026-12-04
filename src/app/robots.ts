import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '/api/'], // Keeps bots out of your backend routes
    },
    sitemap: 'https://app.thedelivery.co.za/sitemap.xml',
  };
}
