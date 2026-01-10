import HeaderSlim from "@/app/components/english/Header/HeaderSlim";
import ShopContent from "./ShopContent";
import Link from "next/link";
import Footer from "@/app/components/english/Footer/Footer";
import Services from "@/app/components/english/Lists/Services";
import WhatsAppButton from "@/app/components/english/Footer/WhatsAppButton";
import Script from "next/script";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;
const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export async function generateMetadata() {
  const title = "Eravist Shop – Buy Quality Backpacks in Morocco";
  const description =
    "Browse our amazing products in the Eravist Shop. Find the best deals and discounts!";

  const canonical = `${BASE_URL}/en/shop`;
  const image = `${BASE_URL}/default-product.webp`;

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/en/shop`,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [image],
      type: "website",
    },
  };
}

export default function ShopPage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Eravist",
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${BASE_URL}/en/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/en` },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${BASE_URL}/en/shop` },
    ],
  };
  const canonical = `${BASE_URL}/en/shop`;

  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/shop`,
    'en-MA': `${BASE_URL}/en/shop`,
    'ar-MA': `${BASE_URL}/ar/shop`,
    'x-default': canonical,
  };
  return (
    <>
      {/* SEO */}
      {Object.entries(alternatives).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}
      <Script
        id="website-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />


      <Script
        id="website-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      <HeaderSlim />

      <div className="breadcrumb">
        <ul className="container">
          <li>
            <Link href="/en">Home</Link>
          </li>
          <li>
            <span>Shop</span>
          </li>
        </ul>
      </div>

      <ShopContent />
      <WhatsAppButton />
      <Services />
      <Footer />
    </>
  );
}
