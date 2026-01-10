import HeaderSlim from "@/app/components/french/Header/HeaderSlim";
import ShopContent from "./ShopContent";
import Link from "next/link";
import Footer from "@/app/components/french/Footer/Footer";
import Services from "@/app/components/french/Lists/Services";
import WhatsAppButton from "@/app/components/french/Footer/WhatsAppButton";
import Script from "next/script";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!;

export async function generateMetadata() {
  const title = "Boutique Eravist – Achetez des Sacs à Dos de Qualité au Maroc";
  const description =
    "Découvrez notre collection de sacs à dos premium sur la boutique Eravist. Profitez des meilleures offres et réductions au Maroc !";

  const canonical = `${BASE_URL}/fr/shop`;
  const image = `${BASE_URL}/default-product.webp`;

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/fr/shop`,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [image],
      type: "website",
      locale: "fr_MA",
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
      target: `${BASE_URL}/fr/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/fr` },
      { "@type": "ListItem", position: 2, name: "Boutique", item: `${BASE_URL}/fr/shop` },
    ],
  };

  const canonical = `${BASE_URL}/fr/shop`;

  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/shop`,
    'en-MA': `${BASE_URL}/en/shop`,
    'ar-MA': `${BASE_URL}/ar/shop`,
    'x-default': canonical,
  };

  return (
    <>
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

      <div className="breadcrumb">
        <ul className="container">
          <li>
            <Link href="/fr">Accueil</Link>
          </li>
          <li>
            <span>Boutique</span>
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