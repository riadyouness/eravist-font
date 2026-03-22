import './shop.css'
import './post.css'

import SectionContentAr from "./SectionContent"; // Version Arabe du composant
import FooterAr from "@/app/components/arabic/Footer/Footer";
import HeaderSlimAr from "@/app/components/arabic/Header/HeaderSlim";
import ServicesAr from "@/app/components/arabic/Lists/Services";
import Link from "next/link";
import WhatsAppButton from '@/app/components/arabic/Footer/WhatsAppButton';

async function getCategory(slug: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  console.log(`${API_URL}/api/categories/ar/slug/${slug}`)
  const res = await fetch(
    `${API_URL}/api/categories/ar/slug/${slug}`
  );

  if (!res.ok) return null;
  return res.json();
}

export default async function CategoryPageAr({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const data = await getCategory(slug);

  if (!data) return null;

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  // SEO Localisé en Arabe
  const title = `${data.name} في المغرب`;
  const desc = data.content || title;
  const image = `${API_URL}${data.category_image || ""}`;
  const canonical = `${BASE_URL}/ar/category/${slug}`;

  // Structured data: CollectionPage
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `فئة ${data.name_ar}`,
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
      url: `${BASE_URL}/ar/product/${p.slug}`,
      name: p.name_ar,
      image: p.image ? `${BASE_URL}/images/products/${p.image}` : image,
      description: p.shortDescription_ar || desc,
    })),
  };

  // Structured data: Breadcrumbs localisés
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${BASE_URL}/ar` },
      { "@type": "ListItem", position: 2, name: "المتجر", item: `${BASE_URL}/ar/shop` },
      { "@type": "ListItem", position: 3, name: title, item: canonical },
    ],
  };

  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/category/${slug}`,
    'en-MA': `${BASE_URL}/en/category/${slug}`,
    'ar-MA': `${BASE_URL}/ar/category/${slug}`,
    'x-default': `${BASE_URL}/ar/category/${slug}`, // Par défaut vers l'arabe ici
  };

  return (
    <div dir="rtl" className="arabic-wrapper"> {/* Support RTL global */}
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
      <meta property="og:locale" content="ar_MA" />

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

      <HeaderSlimAr />

      <div className="breadcrumb ar">
        <ul className="container">
          <li><Link href="/ar">الرئيسية</Link></li>
          <li><Link href="/ar#collection">الأقسام</Link></li>
          <li><span aria-current="page">{data.name}</span></li>
        </ul>
      </div>

      <SectionContentAr
        initialProducts={data.products}
        categoryName={data.name}
        article={data.article}

      />


      <ServicesAr />
      <WhatsAppButton />
      <FooterAr />
    </div>
  );
}