export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://cavendishharley-demo.co.uk';
  const routes = [
    '',
    '/treatments',
    '/team',
    '/fees',
    '/patient-journey',
    '/contact',
    '/company-information',
    '/privacy',
    '/accessibility',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date('2026-12-14'),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/team' || route === '/treatments' ? 0.9 : 0.7,
  }));
}
