
import Footer from "@/app/components/english/Footer/Footer";
import HeaderSlim from "@/app/components/english/Header/HeaderSlim";
import PostContent from './postContent';
import Link from "next/link";
import WhatsAppButton from "@/app/components/english/Footer/WhatsAppButton";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

interface PostPageProps {
    params: { slug: string };
}

async function getPost(slug: string) {
    const res = await fetch(`${API_URL}/api/posts/slug/${slug}`, {
        next: { revalidate: 600 }
    });
    if (!res.ok) return null;
    return res.json();
}

function getDesc(txt: any) {
    if (typeof txt === "string") return txt.replace(/<[^>]*>/g, '').split('.')[0] + '.';
    return '';
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {

        return (
            <>
                <HeaderSlim />
                <div dir="ltr" className="not-found" style={{ padding: "140px 0", textAlign: "center" }}>
                    <h1>Post not found</h1>
                    <Link href="/en/blog" className="link">The Blog</Link>
                </div>;
            </>
        );
    }

    // SEO metadata
    const title = post.title;
    // const desc =  post.content?.replace(/<[^>]+>/g, "").slice(0, 160) || "Backpack Blog Morocco";
    const desc = post.content ? getDesc(post.content) : 'Backpack Blog Morocco';

    const canonical = `${BASE_URL}/en/blog/post/${slug}`;
    const CLOUDINARY_ID = process.env.NEXT_PUBLIC_CLOUDINARY
    const image1 = post.image ? `${API_URL}${post.image}` : `${BASE_URL}/images/default-post.webp`;
    const imageName = post.image ? post.image.split('/').pop() : 'default-post.webp';
    const image = post.image
        ? `https://res.cloudinary.com/${CLOUDINARY_ID}/image/upload/q_auto,f_auto/${imageName}`
        : `${BASE_URL}/images/default-post.webp`;
    const author = post.fullname ? post.fullname.split(',')[0] : "Eravist"

    // JSON-LD structured data
    const blogPostingSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        alternativeHeadline: post.subtitle || "",
        description: desc,
        image: image,
        author: { "@type": "Person", name: author },
        publisher: {
            "@type": "Organization",
            "name": "Eravist",
            "logo": {
                "@type": "ImageObject",
                "url": `${BASE_URL}/logo.png`
            }
        },
        datePublished: post.created_at,
        dateModified: post.updated_at,
        url: canonical,
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonical
        }
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/en` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/en/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
    };


    const alternatives = {
        'fr-MA': `${BASE_URL}/fr/blog/post/${slug}`,
        'en-MA': `${BASE_URL}/en/blog/post/${slug}`,
        'ar-MA': `${BASE_URL}/ar/blog/post/${slug}`,
        'x-default': canonical,
    };

    return (
        <>
            <title>{title}</title>
            <link rel="canonical" href={canonical} />
            <meta name="description" content={desc} />
            {Object.entries(alternatives).map(([lang, url]) => (
                <link key={lang} rel="alternate" hrefLang={lang} href={url} />
            ))}
            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={desc} />
            <meta property="og:image" content={image} />
            <meta property="og:type" content="article" />
            <meta property="og:url" content={canonical} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={desc} />
            <meta name="twitter:image" content={image} />
            <meta name="twitter:site" content="@EravistOfficial" />

            {/* Structured Data */}
            <script
                type="application/ld+json" id="blogPostingSchema"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema).replace(/</g, "\\u003c") }}
            />
            <script
                type="application/ld+json" id="breadcrumbSchema"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
            />

            {/* Page content */}
            <HeaderSlim />
            <div className="breadcrumb">
                <ul className="container">
                    <li><Link className="link" href="/en">Home</Link></li>
                    <li><Link className="link" href="/en/blog">Blog</Link></li>
                    <li><div className='link-title'>{post.title}</div></li>
                </ul>
            </div>

            <PostContent post={post} canonical={canonical} />
            <WhatsAppButton />

            <Footer />

        </>
    );
}
