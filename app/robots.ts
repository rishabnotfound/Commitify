import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/rishab-gautam', '/terms'],
        disallow: ['/api/', '/dashboard', '/graph-editor', '/settings'],
      },
    ],
    host: 'https://commitify.site',
    sitemap: 'https://commitify.site/sitemap.xml',
  };
}
