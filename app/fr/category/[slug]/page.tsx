import './shop.css'
import './post.css'

import SectionContent from "./SectionContent";
import Footer from "@/app/components/french/Footer/Footer";
import HeaderSlim from "@/app/components/french/Header/HeaderSlim";
import Services from "@/app/components/french/Lists/Services";
import Link from "next/link";
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';

async function getCategory(slug: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
console.log(`${API_URL}/api/categories/fr/slug/${slug}`)
  const res = await fetch(
    `${API_URL}/api/categories/fr/slug/${slug}`,
   // { next: { revalidate: 300 } }
  );

  if (!res.ok) return null;
  return res.json();
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const data = await getCategory(slug);

  if (!data) return null;

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  // SEO Localisé
  const title = `${data.name} au Maroc`;
  const desc = data.content || title;
  const image = `${API_URL}${data.category_image || ""}`;
  const canonical = `${BASE_URL}/fr/category/${slug}`;

  // Structured data: CollectionPage
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Catégorie ${data.name}`,
    description: desc,
    url: canonical,
  };

  // Structured data: ItemList
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: data.products.map((p: any, i: number) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE_URL}/fr/product/${p.slug}`,
      name: p.name,
      image: p.image ? `${BASE_URL}/images/products/${p.image}` : image,
      description: p.shortDescription || desc,
    })),
  };

  // Structured data: Breadcrumbs localisés
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/fr` },
      { "@type": "ListItem", position: 2, name: "Boutique", item: `${BASE_URL}/fr/shop` },
      { "@type": "ListItem", position: 3, name: title, item: canonical },
    ],
  };

  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/category/${slug}`,
    'en-MA': `${BASE_URL}/en/category/${slug}`,
    'ar-MA': `${BASE_URL}/ar/category/${slug}`,
    'x-default': `${BASE_URL}/fr/category/${slug}`,
  };

  return (
    <>
      {/* SEO */}
      <title>{title}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={canonical} />
      {Object.entries(alternatives).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}
      {/* OG */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="fr_MA" />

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
      
      <HeaderSlim />

      <div className="breadcrumb">
        <ul className="container">
          <li><Link href="/fr">Accueil</Link></li>
          <li><Link href="/fr/shop">Boutique</Link></li>
          <li><span aria-current="page">{data.name}</span></li>
        </ul>
      </div>

   

<SectionContent
        initialProducts={data.products}
        categoryName={data.name}
        article={data.article}

      />

      <Services />
      <WhatsAppButton />
      <Footer />
    </>
  );
}