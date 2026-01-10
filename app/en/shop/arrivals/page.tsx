import "./../shop.css";

import ListContent from "./../listContent";
import WhatsAppButton from "@/app/components/english/Footer/WhatsAppButton";

// Fetch data
async function getArrivals() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const res = await fetch(`${API_URL}/api/products/arrivals`, { cache: "no-cache" });
  if (!res.ok) return [];
  return res.json();
}

export default async function ArrivalsPage() {
  const products = Array.isArray(await getArrivals()) ? await getArrivals() : [];
  const BASE_URL= process.env.NEXT_PUBLIC_BASE_URL  ;

  const title = "Buy New Arrivals Backpacks in Morocco | Eravist";
  const desc = "Discover our premium selection of new arrival backpacks designed for professionals, commuters, and travelers.";
  const canonical = `${BASE_URL}/en/shop/arrivals`;
  const image = `${BASE_URL}/default-product.webp`;
    const collectionSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "New Arrivals Backpacks",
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
          { "@type": "ListItem", position: 3, name: "New Arrivals", item: canonical },
      ],
  };
  const alternatives = {
    'fr-MA':  `${BASE_URL}/fr/shop/arrivals`,
    'en-MA':  `${BASE_URL}/en/shop/arrivals`,
    'ar-MA':  `${BASE_URL}/ar/shop/arrivals`,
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
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />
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


      <ListContent products={products} titleName="New Arrivals" />
      <WhatsAppButton />

    </>
  );
}
