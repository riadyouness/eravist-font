import "./Home.css";
import type { NextPage } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import Header from "@/app/components/french/Header/Header";
import HomeClient from "./homeClient";
import WhatsAppButton from "@/app/components/french/Footer/WhatsAppButton";

const Home: NextPage = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const title = "Sacs à dos de voyage & équipement outdoor au Maroc";
  const description = "Découvrez des sacs à dos de haute qualité, du matériel de voyage et de l'équipement d'aventure au Maroc. Livraison gratuite dès 350 Dhs.";
  const canonical = `${BASE_URL}/fr`;
  const IMAGE = `${BASE_URL}/default-product.webp`;

  const faqData = [
    {
      "question": "Quelles sont les meilleures marques de sacs à dos de randonnée pour hommes ?",
      "answer": "Une large gamme de sacs à dos de randonnée est disponible, reconnue pour leur durabilité et leur confort de portage, notamment : Osprey, Gregory, The North Face, Columbia, Salomon et Jack Wolfskin."
    },
    {
      "question": "Quelles sont les meilleures marques de sacs à dos de voyage pour hommes ?",
      "answer": "Pour allier style et fonctionnalité lors de vos voyages, les marques incontournables sont : Tumi, Samsonite, Herschel, Nike (gamme technique), Pacsafe (pour la sécurité) et Thule."
    },
    {
      "question": "Quel est le meilleur choix pour la randonnée : Nylon Ripstop ou Polyester ?",
      "answer": "Le choix dépend de l'usage. Le Nylon Ripstop est idéal pour la randonnée car il est plus léger et plus résistant aux déchirures et à l'eau, tandis que le Polyester est une option plus économique pour un usage quotidien ou urbain."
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
      "target": `${BASE_URL}/fr/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const collectionsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Collections Eravist",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Nouveautés", "url": `${BASE_URL}/fr/shop/new-arrivals` },
      { "@type": "ListItem", "position": 2, "name": "Meilleures Ventes", "url": `${BASE_URL}/fr/shop/best-sellers` },
      { "@type": "ListItem", "position": 3, "name": "Promotions", "url": `${BASE_URL}/fr/shop/discounts` },
    ],
  };

  return (
    <>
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

      <div className="hero fr" id="hero">
        <div className="img-hero-fr">
          <Image
            src="/hero-03.webp"
            alt="Collection de sacs à dos premium Eravist Maroc"
            priority 
            fetchPriority="high" 
            width={1600}
            height={900}
            sizes="(max-width: 768px) 100vw, 1600px"
            className="img"
            style={{ objectFit: 'cover' }} 
          />
        </div>
        <div className="content-hero">
          <div className="container">
            <div className="items">
              <div className="item">
                <div className="home-title">
                  <h1 className="strong">Sacs à Dos Premium Eravist Au Maroc</h1>
                  <h2 className="subtitle-fr">Emportez Tout — Bougez Librement</h2>
                  <h2 className="subtitle-fr">Les Dimensions Homologuées Vol</h2>
                </div>

                <div className="buttons">
                  <Link className="btn btn-ghost" href="/fr/shop">
                    Acheter un Sac
                  </Link>
                  <Link className="btn btn-shop" href="/fr/shop/best-sellers">
                    Meilleures Ventes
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