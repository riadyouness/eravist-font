import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl_a1 = 'https://eravist.vercel.app'
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1
   
    },
    {
      url: `${baseUrl}/en/shop`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9
 
    },
    {
      url: `${baseUrl}/en/product/the-north-face-surge`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8

    },
  ]
}
