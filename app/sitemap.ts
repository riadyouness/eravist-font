
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL + '';
    const languages = ['en', 'fr', 'ar']

    const getAlternatives = (path: string) => {
        const alternates: { [key: string]: string } = {}
        languages.forEach((lang) => {
            alternates[lang] = `${baseUrl}/${lang}${path}`
        })
        return alternates
    }

    return [
        // 1. الصفحة الرئيسية (Home)
        {
            url: baseUrl,
            lastModified: new Date(),
            alternates: {
                languages: getAlternatives(''),
            },
        },
        // 2. صفحة المتجر (Shop)
        {
            url: `${baseUrl}/en/shop`,
            lastModified: new Date(),
            alternates: {
                languages: getAlternatives('/shop'),
            },
        },
        // 3. المنتجات الجديدة (New Arrivals)
        {
            url: `${baseUrl}/en/shop/new-arrivals`,
            lastModified: new Date(),
            alternates: {
                languages: getAlternatives('/shop/new-arrivals'),
            },
        },
        {
            url: `${baseUrl}/en/product/the-north-face-surge`,
            lastModified: new Date(),
            alternates: {
                languages: getAlternatives('/product/the-north-face-surge'),
            },
        },
        {
            url: `${baseUrl}/en/blog`,
            lastModified: new Date(),
            alternates: {
                languages: getAlternatives('/blog'),
            },
        },
    ]
}