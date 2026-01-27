"use server";

import HeaderSlim from "@/app/components/arabic/Header/HeaderSlim";
import Link from "next/link";
import ProductClient from "./ProductClient";
import Services from "@/app/components/arabic/Lists/Services";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;

async function getProduct(slug: string) {
  console.log(`${API_URL}/api/ar/products/slug/${slug}`)
  const res = await fetch(`${API_URL}/api/ar/products/slug/${slug}`, {
    next: { revalidate: 600 }
  });
  if (!res.ok) return null;
  return res.json();
}

async function getReviews(slug: string) {
  const res = await fetch(`${API_URL}/api/reviews/slug/${slug}`, {
    next: { revalidate: 600 }
  });
  if (!res.ok) return [];
  return res.json();
}

async function getFaqs(slug: string) {
  // Updated to /faqs/slug/ar/
  //console.log(`${API_URL}/api/faqs/slug/ar/${slug}`)
  const res = await fetch(`${API_URL}/api/faqs/slug/ar/${slug}`, {
    next: { revalidate: 600 }
  });
  if (!res.ok) return [];
  return res.json();
}

async function getSimilars(slug: string) {
  // Updated to /categories/ar/
  const res = await fetch(`${API_URL}/api/categories/ar/product/slug/${slug}`, {
    next: { revalidate: 600 }
  });
  if (!res.ok) return [];
  return res.json();
}

function getDesc(txt: any) {
  if (typeof txt === "string") return txt.replace(/<[^>]*>/g, '').split('.')[0];
  return '';
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {


    return (

      <>
        <title>المنتج غير موجود</title>
        <HeaderSlim />
        <div dir="rtl" className="not-found ar" style={{ padding: "140px 0", textAlign: "center" }}>
          <h1>المنتج غير موجود</h1>
          <Link href="/ar/shop" className="link">المتجر</Link>
        </div>;
      </>

    );
  }

  const reviews = await getReviews(slug);
  const faqs = await getFaqs(slug);
  const similars = await getSimilars(slug);

  const canonical = `${BASE_URL}/ar/product/${slug}`;

  const image1 = product.image ? `${API_URL}${product.image}` : `${API_URL}/images/default-product.webp`;
  const CLOUDINARY_ID = process.env.NEXT_PUBLIC_CLOUDINARY
  const imageName = product.image ? product.image.split('/').pop() : 'default-product.webp';
  const image = product.image
    ? `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/q_auto,f_auto/${imageName}`
    : `${BASE_URL}/images/default-product.webp`;

  const product_brand = product.brand ? product.brand : 'Eravist'
  const product_sku = product.sku ? product.sku : 'Eravist'

  // Priority to Arabic name and content
  const productName = product.name_ar || product.name;
  const cleanDesc = product.content_ar ? getDesc(product.content_ar) : (product.content_fr ? getDesc(product.content_fr) : '');
  const ratingValue = reviews.length > 0 ? (reviews.reduce((s: any, r: any) => s + (r.stars || 0), 0) / reviews.length).toFixed(1) : undefined;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${BASE_URL}/ar` },
      { "@type": "ListItem", position: 2, name: "المتجر", item: `${BASE_URL}/ar/shop` },
      { "@type": "ListItem", position: 3, name: productName, item: canonical },
    ],
  };

  const productSchema: any = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [image],
    description: cleanDesc,
    sku: product_sku,
    brand: { "@type": "Brand", name: product_brand },
    offers: {
      "@type": "Offer",
      url: canonical,
      priceCurrency: "MAD",
      price: (product.price - (product.price * product.discount) / 100).toFixed(2),
      priceValidUntil: product.dateupdate,
      availability: product.stock > product.sold ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": 40,
          "currency": "MAD"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "MA"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 0,
            "maxValue": 2,
            "unitCode": "DAY"
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 5,
            "unitCode": "DAY"
          }
        }
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "MA",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 30,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn"
      }
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount: reviews.length,
    },
    review:
      reviews.map((r: any) => ({
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": r.username
        },
        "datePublished": r.reviewDate,
        "reviewBody": getDesc(r.review_text),
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": r.stars,
          "bestRating": 5
        }
      }))
  }



  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/product/${slug}`,
    'en-MA': `${BASE_URL}/en/product/${slug}`,
    'ar-MA': `${BASE_URL}/ar/product/${slug}`,
    'x-default': `${BASE_URL}/ar/product/${slug}`,
  };

  return (
    <div dir="rtl">
      {/* ---------------- SEO ---------------- */}
      <title>{productName}</title>
      <meta name="description" content={cleanDesc} />
      <link rel="canonical" href={canonical} />
      {Object.entries(alternatives).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}
      <meta property="og:title" content={productName} />
      <meta property="og:description" content={cleanDesc} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="product" />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="ar_MA" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={productName} />
      <meta name="twitter:description" content={cleanDesc} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@EravistOfficial" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <HeaderSlim />

      <div className="breadcrumb ar">
        <ul className="container">
          <li><Link className="link" href="/ar">الرئيسية</Link></li>
          <li><Link className="link" href="/ar/shop">المتجر</Link></li>
          <li><div className="link-title">{productName}</div></li>
        </ul>
      </div>

      <ProductClient
        product={product}
        reviews={reviews}
        faqs={faqs}
        similars={similars.products}
      />

      <Services />

      <footer className="footer-main-pr">
        <div className="copyright-pr">
          <p>© جميع الحقوق محفوظة | 2022 - 2026 ERAVIST STORES.</p>
        </div>
      </footer>
    </div>
  );
}