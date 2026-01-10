import "./Home.css";

import type { NextPage } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import Header from "@/app/components/arabic/Header/Header";
import HomeClient from "./homeClient";
import WhatsAppButton from "@/app/components/arabic/Footer/WhatsAppButton";

const Home: NextPage = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const title = "إرافست | حقائب ظهر فاخرة ومعدات سفر في المغرب";
  const description = "توصيل مجاني ابتداءً من 350 درهم! اكتشف حقائب ظهر عالية الجودة ومعدات تسلق الجبال في المغرب مع إرافست. جودة، متانة، وتصميم عصري للسفر.";

  const canonical = `${BASE_URL}/ar`;
  const IMAGE = `${BASE_URL}/default-product.webp`;

  /* =======================
      Schema
  ======================= */
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Eravist",
    "url": BASE_URL,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${BASE_URL}/ar/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const collectionsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "تشكيلات إرافست",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "وصلنا حديثاً", "url": `${BASE_URL}/ar/shop/new-arrivals` },
      { "@type": "ListItem", "position": 2, "name": "الأكثر مبيعاً", "url": `${BASE_URL}/ar/shop/best-sellers` },
      { "@type": "ListItem", "position": 3, "name": "تخفيضات", "url": `${BASE_URL}/ar/shop/discounts` },
    ],
  };

  return (
    <div dir="rtl">
      {/* =======================
            SEO & Meta Tags
      ======================= */}
      <title>{title}</title>
      <meta name="description" content={description} />

      <link rel="canonical" href={canonical} />

      {/* Social Media (OG & Twitter) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={IMAGE} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={IMAGE} />

      {/* Multi-language SEO (Hreflang) */}
      <link rel="alternate" href={`${BASE_URL}/`} hrefLang="x-default" />
      <link rel="alternate" href={`${BASE_URL}/en`} hrefLang="en-MA" />
      <link rel="alternate" href={`${BASE_URL}/ar`} hrefLang="ar-MA" />
      <link rel="alternate" href={`${BASE_URL}/fr`} hrefLang="fr-MA" />

      {/* =======================
            Schemas
      ======================= */}
      <Script
        id="website-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="collections-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionsSchema) }}
      />

      {/* =======================
            Content
      ======================= */}
      <Header />

      <div className="hero ar" id="hero">
        <div className="img-hero-ar">
          <Image
            src="/hero-05.webp"
            alt="تشكيلة حقائب الظهر الفاخرة من إرافست المغرب"
            priority
            fetchPriority="high"
            width={1080}
            height={1920}
            sizes="100vw"
            className="img"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="content-hero">
          <div className="container">
            <div className="items">
              <div className="item">
                <div className="home-title">
                  <span className="strong-ar">بحال ديما خطوة نحو القمة</span>
                  <h1 className="subtitle-ar">
                    إرافست — أفضل مستلزمات السفر في المغرب
                  </h1>
                  <h2 className="subtitle-ar">احمل كل شيء وتحرك بحرية</h2>

                </div>

                <div className="buttons">
                  <Link className="btn btn-ghost" href="/ar/shop">
                    تسوق الآن
                  </Link>
                  <Link className="btn btn-shop" href="/ar/shop/best-sellers">
                    الأكثر مبيعاً
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HomeClient />
      <WhatsAppButton />
    </div>
  );
};

export default Home;