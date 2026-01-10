import "./../shop.css";

import ListContent from "./../listContent";
import WhatsAppButton from "@/app/components/english/Footer/WhatsAppButton";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getBestSellers() {

    const res = await fetch(`${API_URL}/api/products/premium`, { cache: "no-cache" });
    if (!res.ok) return null;
    return res.json();
}

export default async function BestSellersPage() {
    const data = await getBestSellers();
    const products = Array.isArray(data) ? data : [];
    const BASE_URL= process.env.NEXT_PUBLIC_BASE_URL  ;

    // SEO metadata
    const title = "Best Seller Backpacks in Morocco | Durable & Stylish | Eravist";
    const desc =
        "Discover best seller backpacks in Morocco. High-quality, durable, and stylish backpacks for work, travel, and everyday use. Free shipping across Morocco.";

    const canonical = `${BASE_URL}/en/shop/best-sellers`;
    const image = `${BASE_URL}/default-product.webp`;

    // Structured data: CollectionPage
    const collectionSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Premium Backpacks",
        description: desc,
        url: canonical,
    };

    // Structured data: ItemList
    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: products.map((p: any, i: number) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${BASE_URL}/en/product/${p.slug}`,
            name: p.name,
            image: p.image ? `${BASE_URL}/images/products/${p.image}` : image,
            description: p.shortDescription || desc,
        })),
    };

    // Structured data: Breadcrumbs
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/en` },
            { "@type": "ListItem", position: 2, name: "Shop", item: `${BASE_URL}/en/shop` },
            { "@type": "ListItem", position: 3, name: "Best Seller Backpacks", item: canonical },
        ],
    };
    const alternatives = {
        'fr-MA':  `${BASE_URL}/fr/shop/best-seller`,
        'en-MA':  `${BASE_URL}/en/shop/best-seller`,
        'ar-MA':  `${BASE_URL}/ar/shop/best-seller`,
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
            <title>{title}</title>
            <link rel="canonical" href={canonical} />
            <meta name="description" content={desc} />
            <meta name="keywords" content="premium backpacks, buy backpacks Morocco, durable backpacks, stylish backpacks, travel backpacks" />

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={desc} />
            <meta property="og:image" content={image} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonical} />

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



            <ListContent products={products} titleName="Best-selling" />
            <WhatsAppButton />


        </>
    );
}
