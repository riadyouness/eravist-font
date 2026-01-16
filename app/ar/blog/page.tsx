import Footer from "@/app/components/arabic/Footer/Footer";
import Link from "next/link";
import HeaderSlim from "@/app/components/arabic/Header/HeaderSlim";
import BlogContent from "./blogContent";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getPosts() {
  const res = await fetch(`${API_URL}/api/posts/`, { 
    next: { revalidate: 600 }
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function BlogPage() {
  const data = await getPosts();
  const posts = Array.isArray(data) ? data : [];
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  // SEO metadata localized in Arabic
  const title = "مدونة حقائب الظهر المغرب | نصائح، مراجعات ودلائل | Eravist";
  const desc =
    "اكتشف مدونتنا للحصول على نصائح الخبراء، المراجعات والدلائل حول حقائب الظهر الفاخرة في المغرب. ابقَ على اطلاع بأحدث الأساليب والاتجاهات.";
  const canonical = `${BASE_URL}/ar/blog`;
  const CLOUDINARY_ID = process.env.NEXT_PUBLIC_CLOUDINARY
  const image1 = `${API_URL}/images/default-blog.webp`;
  const imageName =  'default-blog.webp';
  const image =  `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/q_auto,f_auto/${imageName}`
  const author = "فريق تحرير إيرافيست";

  // Structured Data: CollectionPage for Blog
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "مدونة حقائب الظهر المغرب - إيرافيست",
    description: desc,
    url: canonical,
  };

  // Structured Data: BlogPosting for each post
  const blogPostingSchema = posts.map((p: any) => ({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title_ar || p.title, // Use Arabic title if available
    alternativeHeadline: p.subtitle_ar || p.subtitle || "",
    description: p.content_ar
      ? p.content_ar.replace(/<[^>]+>/g, "").slice(0, 160)
      : p.subtitle_ar || desc,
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
    url: `${BASE_URL}/ar/blog/post/${p.slug || p.id}`,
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
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${BASE_URL}/ar` },
      { "@type": "ListItem", position: 2, name: "المدونة", item: `${BASE_URL}/ar/blog` }
    ],
  };

  const alternatives = {
    'fr-MA': `${BASE_URL}/fr/blog`,
    'en-MA': `${BASE_URL}/en/blog`,
    'ar-MA': `${BASE_URL}/ar/blog`,
    'x-default': canonical,
  };

  return (
    <div dir="rtl">

      <>
      
      <title>{title}</title>
      <link rel="canonical" href={canonical} />
      <meta name="description" content={desc} />
      <meta name="keywords" content="مدونة حقائب ظهر المغرب، مراجعات حقائب الظهر، حقائب سفر، حقائب ظهر فاخرة، دليل الموضة" />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="ar_MA" />
      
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

      
      </>
    
      {/* Page content */}
      <div className="blogpage">
        <HeaderSlim />

        <div className="blogpage-content">
          <div className="breadcrumb ar ">
            <ul className="container">
              <li>
                <Link className="link" href="/ar">
                  الرئيسية
                </Link>
              </li>
              <li>
                <span>المدونة</span>
              </li>
            </ul>
          </div>

          <BlogContent />
          <Footer />
        </div>
      </div>
    </div>
  );
}