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
    {
        url: `${baseUrl}/en/blog`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
    {
        url: `${baseUrl}/en/shop/arrivals`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
    {
        url: `${baseUrl}/en/shop/premium`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
    {
        url: `${baseUrl}/en/shop/discounts`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
    {
        url: `${baseUrl}/en/shop/best-sellers`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
    {
        url: `${baseUrl}/en/category/sport_backpack`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
    },
    {
        url: `${baseUrl}/en/category/laptop_backpack`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
    {
        url: `${baseUrl}/en/category/school_backpack`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
    {
        url: `${baseUrl}/en/category/accessories`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9
   
    },
  ]
}
