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

  const faqData = [
    {
      "question": "ما هي أفضل ماركات حقائب الظهر للرجال للمشي لمسافات طويلة (Hiking)؟",
      "answer": "تتوفر تشكيلة واسعة من حقائب الظهر المخصصة للمغامرات والهايكنج مثل أوسبري (Osprey)، جريجوري (Gregory)، وذا نورث فيس (The North Face). تتميز هذه الماركات بمتانتها وتصميمها المريح لتوزيع الوزن خلال الرحلات الطويلة.",
      "link": "https://eravist.vercel.app/ar/shop/premium"
    },
    {
      "question": "أين يمكنني شراء حقائب ظهر فاخرة في المغرب؟",
      "answer": "يمكنك تسوق أفضل ماركات حقائب الظهر العالمية (مثل سامسونايت وتومي) عبر متجر إرافست (Eravist). نوفر تشكيلة مختارة بعناية مع خدمة التوصيل المجاني لجميع مدن المغرب للطلبات فوق 350 درهم.",
      "link": "https://eravist.vercel.app/ar/shop"
    },
    {
      "question": "ما هي أحدث موديلات حقائب الظهر المتوفرة حالياً؟",
      "answer": "نحرص في إرافست على تحديث تشكيلتنا باستمرار. يمكنك الاطلاع على أحدث الموديلات التي وصلت حديثاً، والتي تشمل حقائب تقنية وحقائب سفر عصرية تناسب جميع الاحتياجات.",
      "link": "https://eravist.vercel.app/ar/shop/arrivals"
    },
    {
      "question": "أيهما أفضل لحقائب الهايكنج: النايلون المعالج أم البوليستر؟",
      "answer": "النايلون المعالج (Ripstop Nylon) هو الخيار الأفضل للهايكنج لكونه أخف وزناً وأكثر مقاومة للتمزق والماء. أما البوليستر فهو خيار اقتصادي وعملي للاستخدام اليومي داخل المدينة.",
      "link": "https://eravist.vercel.app/ar/blog"
    },
    {
      "question": "ما الذي يميز حقيبة The North Face Surge عن غيرها؟",
      "answer": "تعتبر حقيبة The North Face Surge مثالية للمسافرين والمغامرين، حيث تتوفر على مقصورات خاصة للحاسوب المحمول ونظام تعليق مريح جداً للظهر معتمد طبياً لتخفيف الضغط أثناء الحمل لفترات طويلة.",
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
                  <span className="strong-ar">ديما خمسة على خمسة.. خليك في القمة </span>
                  <h1 className="subtitle-ar">
                    إرافست — أفضل مستلزمات السفر في المغرب
                  </h1>
                  <h2 className="subtitle-ar subtitle-sm-ar"> 
                    تحرك كل شيء واحمل الحرية <img src="/feather.png" width={40}  style={{ marginTop: '-8px' }} /> عيش  معنا
                  </h2>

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