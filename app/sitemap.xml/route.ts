import { NextResponse } from 'next/server'

export async function GET() {
  const baseUrl = 'https://eravist.vercel.app'

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset 
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">

  <url>
    <loc>${baseUrl}/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/"/>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>

  <url>
    <loc>${baseUrl}/en/shop</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/shop"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar/shop"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr/shop"/>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>${baseUrl}/en/product/the-north-face-surge</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/product/the-north-face-surge"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar/product/the-north-face-surge"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr/product/the-north-face-surge"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/en/product/the-north-face-surge"/>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}
