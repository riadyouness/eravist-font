"use server";

import HeaderSlim from "@/app/components/english/Header/HeaderSlim";
import Link from "next/link";
import ProductClient from "./ProductClient";
import Services from "@/app/components/english/Lists/Services";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;

async function getProduct(slug: string) {
  console.log(`${API_URL}/api/products/slug/${slug}`)
  const res = await fetch(`${API_URL}/api/products/slug/${slug}`, {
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
  const res = await fetch(`${API_URL}/api/faqs/slug/en/${slug}`, {
    next: { revalidate: 600 }
  });
  if (!res.ok) return [];
  return res.json();
}

async function getSimilars(slug: string) {
  const res = await fetch(`${API_URL}/api/categories/en/product/slug/${slug}`, {
    next: { revalidate: 600 }
  });
  if (!res.ok) return [];
  return res.json();
}


function getDesc(txt: any) {
  if (typeof txt === "string") return txt.replace(/<[^>]*>/g, '').split('.')[0] + '.';
  return '';
}



export default async function ProductPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;

  const product = await getProduct(slug);

  if (!product) {

    return (
      <>
        <title>Product not found</title>
        <HeaderSlim />
        <div dir="ltr" className="not-found" style={{ padding: "140px 0", textAlign: "center" }}>
          <h1>Product not found</h1>
          <Link href="/en/shop" className="link">Back TO The Store</Link>
        </div>;
      </>
    );
  }

  const reviews = await getReviews(slug);
  const faqs = await getFaqs(slug);
  const similars = await getSimilars(slug);

  const canonical = `${BASE_URL}/en/product/${slug}`

  const image1 = product.image ? `${API_URL}${product.image}` : `${API_URL}/images/default-product.webp`;
  const CLOUDINARY_ID = process.env.NEXT_PUBLIC_CLOUDINARY
  const imageName = product.image ? product.image.split('/').pop() : 'default-product.webp';
  const image = product.image
    ? `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/q_auto,f_auto/${imageName}`
    : `${BASE_URL}/images/default-product.webp`;


  const product_brand = product.brand ? product.brand : 'Eravist'
  const product_sku = product.sku ? product.sku : 'Eravist'

  const cleanDesc = product.content ? getDesc(product.content) : '';

  const ratingValue = reviews.length > 0 ? (reviews.reduce((s: any, r: any) => s + (r.stars || 0), 0) / reviews.length).toFixed(1) : undefined;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/en` },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${BASE_URL}/en/shop` },
      { "@type": "ListItem", position: 3, name: product.name, item: canonical },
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





  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f: any) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: getDesc(f.answer),

      },
    })),
  } : null;
  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/product/${slug}`,
    'en-MA': `${BASE_URL}/en/product/${slug}`,
    'ar-MA': `${BASE_URL}/ar/product/${slug}`,
    'x-default': canonical,
  };

  return (
    <>
      {/* ---------------- SEO ---------------- */}
      <>

        <title>{product.name}</title>
        <meta name="description" content={cleanDesc} />
        <link rel="canonical" href={`${BASE_URL}/en/product/${slug}`} />
        {Object.entries(alternatives).map(([lang, url]) => (
          <link key={lang} rel="alternate" hrefLang={lang} href={url} />
        ))}
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={cleanDesc} />
        <meta property="og:image" content={image} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={`${BASE_URL}/en/product/${slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={product.name} />
        <meta name="twitter:description" content={cleanDesc} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:site" content="@EravistOfficial" />
        <script type="application/ld+json" id="breadcrumbSchema" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <script type="application/ld+json" id="productSchema" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
        <script type="application/ld+json" id="faqSchema" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </>

      <HeaderSlim />
      <div className="breadcrumb">
        <ul className="container">
          <li><Link className="link" href="/en">Home</Link></li>
          <li><Link className="link" href="/en/shop">Shop</Link></li>
          <li><div className="link-title">{product.name}</div></li>
        </ul>
      </div>

      <ProductClient product={product} reviews={reviews} faqs={faqs} similars={similars.products} />

      <Services />

      <footer className="footer-main-pr">
        <div className="copyright-pr">
          <p>© All Rights Reserved | 2022 - 2025 ERAVIST STORES.</p>
        </div>
      </footer>
    </>
  );
}
