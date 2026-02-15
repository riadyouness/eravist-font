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
      "question": "What are the best men's backpack brands for hiking in Morocco?",
      "answer": "For hiking and trekking in Morocco, the most recommended brands are Osprey, Gregory, The North Face, and Salomon. These brands offer superior durability and advanced suspension systems designed for rugged terrains.",
      "link": "https://eravist.vercel.app/en/shop/premium"
    },
    {
      "question": "Where can I buy premium travel backpacks in Morocco?",
      "answer": "You can find an exclusive selection of premium travel brands like Samsonite, Tumi, and Thule at Eravist. We offer free delivery across Morocco for all orders over 350 DH.",
      "link": "https://eravist.vercel.app/en/shop"
    },
    {
      "question": "What are the latest backpack arrivals at Eravist?",
      "answer": "Our latest collection features the newest technical gear and stylish travel bags. We constantly update our catalog with top-tier models to ensure you have the best gear for your next adventure.",
      "link": "https://eravist.vercel.app/en/shop/arrivals"
    },
    {
      "question": "Which material is better for hiking: Ripstop Nylon or Polyester?",
      "answer": "Ripstop Nylon is significantly better for hiking because it is lightweight, highly durable, and water-resistant. Polyester is a more budget-friendly option suitable for daily urban use.",
      "link": "https://eravist.vercel.app/en/blog"
    },
    {
      "question": "Why is the The North Face Surge backpack good for travel?",
      "answer": "The North Face Surge is highly versatile, featuring a dedicated laptop compartment and an ACA-certified suspension system for maximum comfort during long commutes or flights.",
      "link": "https://eravist.vercel.app/en/product/the-north-face-surge"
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
                  <p className="subtitle">Move Everything — Carry Freely</p>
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