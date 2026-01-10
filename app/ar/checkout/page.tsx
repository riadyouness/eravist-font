import Link from "next/link";
import ContentCheckout from "./contentCheckout";

export default async function CheckoutPage() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // SEO metadata localized in Arabic
  const title = "الدفع الآمن | اشتري حقائب الظهر الفاخرة في المغرب | Eravist";
  const desc =
    "أكمل عملية الشراء بأمان على إيرافيست. دفع سريع، توصيل موثوق في جميع أنحاء المغرب وخدمة عملاء في استماعكم.";
  const canonical = `${BASE_URL}/ar/checkout`;
  const image = `${API_URL}/images/checkout.webp`;

  // Structured Data: Checkout Page
  const checkoutSchema = {
    "@context": "https://schema.org",
    "@type": "CheckoutPage",
    name: "الدفع الآمن – إيرافيست",
    description: desc,
    url: canonical,
  };

  // Structured Data: Breadcrumbs
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${BASE_URL}/ar` },
      { "@type": "ListItem", position: 2, name: "الدفع", item: canonical },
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
      <meta property="og:locale" content="ar_MA" />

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

      <section className="checkout ar" dir="rtl">
        <div className="checkout-header">
          <div className="container">
            <Link href="/ar" className="logo-link">
              <img src="/logo.svg" width={24} alt="Eravist Logo" />
              <span>إيرافست</span>
            </Link>

            <Link href="/ar/shop" className="btn-back">
              العودة للمتجر
            </Link>
          </div>
        </div>
        
        <ContentCheckout />

        <div className="copyrightsm">
          <p>© جميع الحقوق محفوظة | 2022 - 2026 ERAVIST STORES.</p>
        </div>
      </section>
    </>
  );
}