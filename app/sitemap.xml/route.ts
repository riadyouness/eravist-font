import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = 'https://eravist.vercel.app';
  
  // بناء كود الـ XML يدوياً لضمان التنسيق
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${baseUrl}/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en" />
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr" />
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/en/shop</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/shop" />
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr/shop" />
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar/shop" />
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/en/shop/new-arrivals</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/shop/new-arrivals" />
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr/shop/new-arrivals" />
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar/shop/new-arrivals" />
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}