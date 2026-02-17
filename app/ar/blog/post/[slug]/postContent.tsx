"use client";

import './ArticlePage.css'
import ProductList from '@/app/components/arabic/Lists/ProductList'; 
import parse from "html-react-parser";
import Image from 'next/image';

interface Post {
    id: number;
    slug: string;
    title: string;
    subtitle: string;
    title_ar?: string;   // Added support for Arabic fields
    subtitle_ar?: string;
    content: string;
    content_ar?: string;
    image: string;
    created_at: string;
    fullname: string;
}

interface PostContentProps {
    post: Post;
    canonical: string;
}

const PostContent: React.FC<PostContentProps> = ({ post, canonical }) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const url = canonical;

    if (!post) return <p className="container">جاري تحميل المقال...</p>;

    // Use Arabic fields if available, otherwise fallback to default
    const displayTitle = post.title_ar || post.title;
    const displaySubtitle = post.subtitle_ar || post.subtitle;
    const displayContent = post.content_ar || post.content;

    return (
        <div className="article-page ar" dir="rtl">
            <div className="container">
                <main className="article-items" role="main">

                    <aside className="article-media" aria-label={displayTitle}>
                        <figure className="thumb">
                            <div className="image">
                                {post.image && (
                                    <Image
                                        src={`${API_URL}${post.image}`}
                                        alt={displayTitle}
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                )}
                            </div>
                            <div className="share-buttons">
                                <a className='btn-facebook'
                                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    مشاركة على فيسبوك
                                </a>

                                <a
                                    href={`https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(displayTitle)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ background: '#000' }}
                                >
                                    مشاركة على X
                                </a>

                                <a className='btn-linkedin'
                                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    مشاركة على لينكد إن
                                </a>
                            </div>
                        </figure>
                    </aside>

                    <article className="article-content">
                        <div className="article-heading">
                            <div className="article-meta">{displaySubtitle}</div>
                            <h1 className="article-title">{displayTitle}</h1>
                            <p className="article-date">
                                نُشر في {new Date(post.created_at).toLocaleDateString("ar-MA", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })}
                                {post.fullname &&
                                    <span>
                                        {" "} | بقلم <strong>{post.fullname.split(',')[1]}</strong>
                                    </span>
                                }
                            </p>
                        </div>

                        <section className="article-body" aria-labelledby="post-title">
                            {parse(displayContent || "")}
                        </section>
                    </article>
                </main>
            </div>

            <ProductList title='متجرنا' />
        </div>
    );
};

export default PostContent;