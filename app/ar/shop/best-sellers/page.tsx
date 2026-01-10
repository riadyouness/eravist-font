import "./../shop.css";
import ListContent from "./../listContent";
import WhatsAppButton from "@/app/components/arabic/Footer/WhatsAppButton";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getBestSellers() {
    // API updated to /ar/
    const res = await fetch(`${API_URL}/api/ar/products/premium`, { cache: "no-cache" });
    if (!res.ok) return null;
    return res.json();
}

export default async function BestSellersPage() {
    const data = await getBestSellers();
    const products = Array.isArray(data) ? data : [];
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

    // SEO Metadata in Arabic
    const title = "الأكثر مبيعاً من حقائب الظهر في المغرب | جودة وأناقة | Eravist";
    const desc =
        "اكتشف حقائب الظهر الأكثر مبيعاً في المغرب. جودة عالية، متانة وأناقة للعمل، السفر والاستخدام اليومي. شحن مجاني لجميع أنحاء المغرب.";

    const canonical = `${BASE_URL}/ar/shop/best-sellers`;
    const image = `${BASE_URL}/default-product.webp`;

    // Structured Data: CollectionPage
    const collectionSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "الأكثر مبيعاً",
        description: desc,
        url: canonical,
    };

    // Structured Data: ItemList
    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: products.map((p: any, i: number) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${BASE_URL}/ar/product/${p.slug}`,
            name: p.name,
            image: p.image ? `${BASE_URL}/images/products/${p.image}` : image,
            description: p.shortDescription || desc,
        })),
    };

    // Structured Data: Breadcrumb
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${BASE_URL}/ar` },
            { "@type": "ListItem", position: 2, name: "المتجر", item: `${BASE_URL}/ar/shop` },
            { "@type": "ListItem", position: 3, name: "الأكثر مبيعاً", item: canonical },
        ],
    };

    const alternatives = {
        'fr-MA': `${BASE_URL}/fr/shop/best-sellers`,
        'en-MA': `${BASE_URL}/en/shop/best-sellers`,
        'ar-MA': `${BASE_URL}/ar/shop/best-sellers`,
        'x-default': canonical,
    };

    return (
        <>
            {/* SEO */}
            <title>{title}</title>
            <link rel="canonical" href={canonical} />
            {Object.entries(alternatives).map(([lang, url]) => (
                <link key={lang} rel="alternate" hrefLang={lang} href={url} />
            ))}
            <meta name="description" content={desc} />
            <meta name="keywords" content="حقائب ظهر الأكثر مبيعاً, حقائب ظهر مشهورة, حقيبة ظهر للعمل المغرب, حقيبة ظهر للسفر المغرب, eravist best sellers" />

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={desc} />
            <meta property="og:image" content={image} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonical} />
            <meta property="og:locale" content="ar_MA" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={desc} />
            <meta name="twitter:image" content={image} />
            <meta name="twitter:site" content="@EravistOfficial" />

            {/* Structured Data */}
            <script
                id="collection-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c') }}
            />
            <script
                id="schema-itemlist"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, '\\u003c') }}
            />
            <script
                id="schema-breadcrumbs"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
            />

            {/* titleName prop updated to Arabic */}
            <ListContent products={products} titleName="الأكثر مبيعاً" />
            <WhatsAppButton />
        </>
    );
}