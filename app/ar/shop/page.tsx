import HeaderSlim from "@/app/components/arabic/Header/HeaderSlim";
import ShopContent from "./ShopContent";
import Link from "next/link";
import Footer from "@/app/components/arabic/Footer/Footer";
import Services from "@/app/components/arabic/Lists/Services";
import WhatsAppButton from "@/app/components/arabic/Footer/WhatsAppButton";
import Script from "next/script";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;

export async function generateMetadata() {
  const title = "متجر إيرافيست – اشتري حقائب ظهر عالية الجودة في المغرب";
  const description =
    "اكتشف مجموعتنا من حقائب الظهر الفاخرة على متجر إيرافيست. استمتع بأفضل العروض والتخفيضات في المغرب!";

  const canonical = `${BASE_URL}/ar/shop`;
  const image = `${BASE_URL}/default-product.webp`;

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/ar/shop`,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [image],
      type: "website",
      locale: "ar_MA",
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
      target: `${BASE_URL}/ar/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${BASE_URL}/ar` },
      { "@type": "ListItem", position: 2, name: "المتجر", item: `${BASE_URL}/ar/shop` },
    ],
  };

  const canonical = `${BASE_URL}/ar/shop`;

  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/shop`,
    'en-MA': `${BASE_URL}/en/shop`,
    'ar-MA': `${BASE_URL}/ar/shop`,
    'x-default': canonical,
  };

  return (
    <div dir="rtl">
      {/* SEO Alternates */}
      {Object.entries(alternatives).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}

      <Script
        id="breadcrumb-schema"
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

      <div className="breadcrumb ar">
        <ul className="container">
          <li>
            <Link href="/ar">الرئيسية</Link>
          </li>
          <li>
            <span>المتجر</span>
          </li>
        </ul>
      </div>

      <ShopContent />
      <WhatsAppButton />
      <Services />
      <Footer />
    </div>
  );
}