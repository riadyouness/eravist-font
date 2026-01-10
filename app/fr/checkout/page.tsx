import Link from "next/link";
import ContentCheckout from "./contentCheckout";

export default async function CheckoutPage() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // SEO metadata localisées
  const title = "Paiement Sécurisé | Achetez vos Sacs à Dos Premium au Maroc | Eravist";
  const desc =
    "Finalisez votre achat en toute sécurité sur Eravist. Paiement rapide, livraison fiable partout au Maroc et service client à votre écoute.";
  const canonical = `${BASE_URL}/fr/checkout`;
  const image = `${API_URL}/images/checkout.webp`;

  // Structured Data: Checkout Page
  const checkoutSchema = {
    "@context": "https://schema.org",
    "@type": "CheckoutPage",
    name: "Paiement Sécurisé – Eravist",
    description: desc,
    url: canonical,
  };

  // Structured Data: Breadcrumbs
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/fr` },
      { "@type": "ListItem", position: 2, name: "Paiement", item: canonical },
    ],
  };

  return (
    <>
      <title>{title}</title>
      <link rel="canonical" href={canonical} />
      <meta name="description" content={desc} />
      <meta name="robots" content="noindex, follow" />
      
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

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(checkoutSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="checkout">
        <div className="checkout-header">
          <div className="container">
            <Link href="/fr" className="logo-link">
              <img src="/logo.svg" width={24} alt="Eravist Logo" />
              <span>eravist</span>
            </Link>

            <Link href="/fr/shop" className="btn-back">
              Retour à la boutique
            </Link>
          </div>
        </div>
        
        <ContentCheckout />

        <div className="copyrightsm">
          <p>© Tous droits réservés | 2022 - 2026 ERAVIST STORES.</p>
        </div>
      </section>
    </>
  );
}