import './shop.css'
import './post.css'

import SectionContent from "./SectionContent";
import Footer from "@/app/components/english/Footer/Footer";
import HeaderSlim from "@/app/components/english/Header/HeaderSlim";
import Services from "@/app/components/english/Lists/Services";
import Link from "next/link";
import WhatsAppButton from '@/app/components/english/Footer/WhatsAppButton';

async function getCategory(slug: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
console.log(`${API_URL}/api/categories/en/slug/${slug}`)
  const res = await fetch(
    `${API_URL}/api/categories/en/slug/${slug}`,
    //{ next: { revalidate: 300 } }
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
console.log
  if (!data) return null;

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const title = `${data.name} in Morocco`;
  const desc = data.content || title;
  const image = `${API_URL}${data.category_image || ""}`;
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const canonical = `${BASE_URL}/en/category/${slug}`;
  // Structured data: CollectionPage
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${title} Category`,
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
      { "@type": "ListItem", position: 3, name: "Premium Backpacks", item: canonical },
    ],
  };

  const alternatives = {
    'fr-MA':  `${BASE_URL}/fr/category/${slug}`,
    'en-MA':  `${BASE_URL}/en/category/${slug}`,
    'ar-MA':  `${BASE_URL}/ar/category/${slug}`,
    'x-default': canonical,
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
          <li><Link href="/en">Home</Link></li>
          <li><Link href="/en/shop">Shop</Link></li>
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
