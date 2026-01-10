import "./../shop.css";
import ListContent from "./../listContent";
import WhatsAppButton from "@/app/components/french/Footer/WhatsAppButton";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getPremium() {
    const res = await fetch(`${API_URL}/api/fr/products/premium`, { cache: "no-cache" });
    if (!res.ok) return null;
    return res.json();
}

export default async function PremiumPage() {
    const data = await getPremium();
    const products = Array.isArray(data) ? data : [];
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

    // Métadonnées SEO en français
    const title = "Acheter des Sacs à Dos Premium au Maroc | Eravist";
    const desc =
        "Découvrez nos sacs à dos premium au Maroc. Durables, élégants et parfaits pour le travail, les voyages ou un usage quotidien. Livraison gratuite disponible.";
    const canonical = `${BASE_URL}/fr/shop/premium`;
    const image = `${BASE_URL}/default-product.webp`;

    // Données structurées : CollectionPage
    const collectionSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Sacs à Dos Premium",
        description: desc,
        url: canonical,
    };

    // Données structurées : ItemList
    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: products.map((p: any, i: number) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${BASE_URL}/fr/product/${p.slug}`,
            name: p.name,
            image: p.image ? `${BASE_URL}/images/products/${p.image}` : image,
            description: p.shortDescription || desc,
        })),
    };

    // Données structurées : Fil d'Ariane (Breadcrumbs)
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/fr` },
            { "@type": "ListItem", position: 2, name: "Boutique", item: `${BASE_URL}/fr/shop` },
            { "@type": "ListItem", position: 3, name: "Sacs à Dos Premium", item: canonical },
        ],
    };

    const alternatives = {
        'fr-MA': `${BASE_URL}/fr/shop/premium`,
        'en-MA': `${BASE_URL}/en/shop/premium`,
        'ar-MA': `${BASE_URL}/ar/shop/premium`,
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
            <meta name="keywords" content="sacs à dos premium, acheter sac à dos Maroc, sacs à dos durables, sacs à dos élégants, sacs à dos voyage" />

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={desc} />
            <meta property="og:image" content={image} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonical} />
            <meta property="og:locale" content="fr_MA" />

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

            <ListContent products={products} titleName="Sacs à Dos Premium" />
            <WhatsAppButton />
        </>
    );
}