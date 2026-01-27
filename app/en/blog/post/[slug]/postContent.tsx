"use client";

import './ArticlePage.css'
import ProductList from '@/app/components/english/Lists/ProductList';
import parse from "html-react-parser";
import Image from 'next/image';

interface Post {
    id: number;
    slug: string;
    title: string;
    subtitle: string;
    content: string;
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

    console.log(url)
    const desc = post.content?.replace(/<[^>]+>/g, "").slice(0, 160) + "  read more" || "Backpack Blog Morocco";
    if (!post) return <p className="container">Loading post...</p>;

    return (
        <div className="article-page">

            <div className="container">
                <main className="article-items" role="main">

                    <aside className="article-media" aria-label="Post image">
                        <figure className="thumb">
                            <div className="image">
                                {post.image && (
                                    <Image
                                        src={`${API_URL}${post.image}`}
                                        alt={post.title}
                                        fill
                                        priority
                                        fetchPriority="high"
                                        loading="eager"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                )}
                            </div>
                            <div className="share-buttons" >
                                <a  className='btn-facebook'
                                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Share on Facebook
                                </a>

                                <a
                                    href={`https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ background: '#000' }}
                                >
                                    Share on X
                                </a>

                                <a   className='btn-linkedin'
                                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Share on LinkedIn
                                </a>
                            </div>
                        </figure>

                    </aside>

                    <article className="article-content">
                        <div className="article-heading">
                            <div className="article-meta">{post.subtitle}</div>
                            <h1 className="article-title">{post.title}</h1>
                            <p className="article-date">
                                Post on {new Date(post.created_at).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })} <span></span>
                                {post.fullname &&
                                    <span>
                                        | By <strong>{post.fullname.split(',')[0]}</strong>
                                    </span>
                                }
                            </p>
                        </div>

                        <section className="article-body" aria-labelledby="post-title">
                            {parse(post.content || "")}
                        </section>
                    </article>
                </main>
            </div>

            <ProductList title='Our Store' />
        </div >
    );
};

export default PostContent;
