"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Post {
    id: number;
    slug: string;
    title_ar: string;
    subtitle_ar: string;
    image: string;
}

export default function BlogList() {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const [posts, setPosts] = useState([]);

    const fetchPosts = async () => {
        try {
            // Keeping API URL unchanged as requested
            const response = await fetch(`${API_URL}/api/posts/last`);
            const data = await response.json();
            setPosts(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <section className="blog-page ar">
            <div className="container">
                <div className="heading">
                    <h2 className='title ar'>
                        <span>أخبار الهايكنغ والحقائب</span>
                    </h2>
                    <button className="btn-read-more">
                        المقالات الجديدة
                    </button>
                </div>

                {posts.length > 0 &&
                    <div className="blog-items">
                        {posts.map((post: Post, i) => (
                            <article className="article-card" key={post.id}>
                                {/* Updated link to French blog path */}
                                <Link href={`/ar/blog/post/${post.slug}`} className="article-link" >
                                    <span className="sr-only">{post.subtitle_ar}</span>
                                    <div className="article-content">
                                        {post.subtitle_ar && (
                                            <p className="article-subtitle">{post.subtitle_ar}</p>
                                        )}

                                        {post.title_ar && (
                                            <h3 className="article-title">{post.title_ar}</h3>
                                        )}
                                    </div>
                                    <div className="img">
                                        <Image
                                            priority={i === 0}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 400px"
                                            src={`${API_URL + post.image}`}
                                            alt={post.title_ar}
                                        />
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                }
            </div>
        </section>
    )
}