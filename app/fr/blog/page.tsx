import Footer from "@/app/components/french/Footer/Footer";
import Link from "next/link";
import HeaderSlim from "@/app/components/french/Header/HeaderSlim";
import BlogContent from "./blogContent";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getPosts() {
  const res = await fetch(`${API_URL}/api/posts/`, { cache: "no-cache" });
  if (!res.ok) return null;
  return res.json();
}

export default async function BlogPage() {
  const data = await getPosts();
  const posts = Array.isArray(data) ? data : [];
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  // SEO metadata localized
  const title = "Blog Sac à Dos Maroc | Conseils, Avis & Guides | Eravist";
  const desc =
    "Découvrez notre blog pour des conseils d'experts, des avis et des guides sur les sacs à dos premium au Maroc. Restez informé des derniers styles et tendances.";
  const canonical = `${BASE_URL}/fr/blog`;
  const CLOUDINARY_ID = process.env.NEXT_PUBLIC_CLOUDINARY
  const image1 = `${API_URL}/images/default-blog.webp`;
  const imageName =  'default-blog.webp';
  const image =  `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/q_auto,f_auto/${imageName}`

  const author = "Équipe éditoriale Eravist";

  // Structured Data: CollectionPage for Blog
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blog Sac à Dos Maroc - Eravist",
    description: desc,
    url: canonical,
  };

  // Structured Data: BlogPosting for each post
  const blogPostingSchema = posts.map((p: any) => ({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    alternativeHeadline: p.subtitle || "",
    description: p.content
      ? p.content.replace(/<[^>]+>/g, "").slice(0, 160)
      : p.subtitle || desc,
    image: p.image ? `${API_URL}${p.image}` : image,
    author: { "@type": "Person", name: author },
    publisher: {
      "@type": "Organization",
      "name": "Eravist",
      "logo": {
        "@type": "ImageObject",
        "url": `${BASE_URL}/logo.png`
      }
    },
    datePublished: p.created_at,
    url: `${BASE_URL}/fr/blog/post/${p.slug || p.id}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical
    }
  }));

  // Breadcrumbs localized
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/fr` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/fr/blog` }
    ],
  };

  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/blog`,
    'en-MA': `${BASE_URL}/en/blog`,
    'ar-MA': `${BASE_URL}/ar/blog`,
    'x-default': canonical,
  };

  return (
    <>
      <title>{title}</title>
      <link rel="canonical" href={canonical} />
      <meta name="description" content={desc} />
      <meta name="keywords" content="blog sac à dos Maroc, avis sacs à dos, sacs de voyage, sacs à dos premium, guides mode" />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="fr_MA" />
      
      {Object.entries(alternatives).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@EravistOfficial" />

      {/* Structured Data */}
      <script
        id="collection-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c") }}
      />
      <script
        id="schema-blogposting"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema).replace(/</g, "\\u003c") }}
      />
      <script
        id="schema-breadcrumbs"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />

      {/* Page content */}
      <div className="blogpage">
        <HeaderSlim />

        <div className="blogpage-content">
          <div className="breadcrumb">
            <ul className="container">
              <li>
                <Link className="link" href="/fr">
                  Accueil
                </Link>
              </li>
              <li>
                <span>Blog</span>
              </li>
            </ul>
          </div>

          <BlogContent />
          <Footer />
        </div>
      </div>
    </>
  );
}