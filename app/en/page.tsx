import "./Home.css";
import type { NextPage } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import Header from "@/app/components/english/Header/Header";
import HomeClient from "./homeClient";
import WhatsAppButton from "@/app/components/english/Footer/WhatsAppButton";

const Home: NextPage = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const title = "Eravist | Adventure Gear, Travel Backpacks in Morocco";
  const description = "Discover high-quality backpacks with Eravist. Hiking, adventure, and travel gear in Morocco. Free shipping on orders from 350 Dhs.";
  
  const canonical = `${BASE_URL}/en`;
  const IMAGE = `${BASE_URL}/default-product.webp`;
  const faqData = [
    {
      "question": "What are the best men's backpack brands for hiking?",
      "answer": "A wide range of men's hiking backpacks is available, known for durability and weight distribution, including: Osprey, Gregory, The North Face, Columbia, Salomon, and Jack Wolfskin."
    },
    {
      "question": "What are the best travel backpack brands for men?",
      "answer": "For style and functionality, the top global brands for travel backpacks include: Tumi, Samsonite, Herschel, Nike (performance line), Pacsafe (for security), and Thule."
    },
    {
      "question": "Which is better for hiking: Ripstop Nylon or Polyester?",
      "answer": "It depends on your needs; Ripstop Nylon is ideal for hiking as it is lighter and more resistant to tears and water, while Polyester is a cost-effective option for daily use and urban travel."
    }
  ];
  /* =======================
      Schema
  ======================= */
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Eravist",
    "url": BASE_URL,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${BASE_URL}/en/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const collectionsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Eravist Collections",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "New Arrivals", "url": `${BASE_URL}/en/shop/new-arrivals` },
      { "@type": "ListItem", "position": 2, "name": "Best Sellers", "url": `${BASE_URL}/en/shop/best-sellers` },
      { "@type": "ListItem", "position": 3, "name": "Discounts", "url": `${BASE_URL}/en/shop/discounts` },
    ],
  };

  return (
    <>
      {/* =======================
           SEO & Meta Tags
      ======================= */}
      <title>{title}</title>
      <meta name="description" content={description} />
      
      {/* إضافة وسم الـ Canonical المفتقد */}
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

<Script
        id="faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"

        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />


      {/* =======================
           Content
      ======================= */}
      <Header />

      <div className="hero en" id="hero">
        <div className="img-hero">
          <Image
            src="/hero-01.webp"
            alt="Eravist Premium Backpacks Collection Morocco" // تحسين الـ Alt Text
            priority
            width={1080}
            height={1920}
            fetchPriority="high"
            sizes="100vw"
            className="img"
          />
        </div>
        <div className="content-hero">
          <div className="container">
            <div className="items">
              <div className="item en">
                <div className="home-title">
                  <h1 className="strong">Eravist Premium Backpacks</h1>
                  <h2 className="subtitle">Best Travel Gear in Morocco</h2>
                  <p className="subtitle">Carry Everything — Move Freely</p>
                </div>

                <div className="buttons">
                  <Link className="btn btn-ghost" href="/en/shop">
                    Shop Backpack
                  </Link>
                  <Link className="btn btn-shop" href="/en/shop/best-sellers">
                    Best Sellers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HomeClient />
      <WhatsAppButton />
    </>
  );
};

export default Home;