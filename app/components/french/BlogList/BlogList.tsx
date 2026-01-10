"use client"; 

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Post {
    id: number;
    slug: string;
    title_fr: string;
    subtitle_fr: string;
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
        <section className="blog-page">
            <div className="container">
                <div className="heading">
                    <h2 className='title'>
                        <span>B</span>
                        <span>L</span>
                        <span>O</span>
                        <span>G</span>
                    </h2>
                </div>

                {posts.length > 0 &&
                    <div className="blog-items">
                        {posts.map((post: Post, i) => (
                            <article className="article-card" key={post.id}>
                                {/* Updated link to French blog path */}
                                <Link href={`/fr/blog/post/${post.slug}`} className="article-link">
                                    <div className="article-content">
                                        {post.subtitle_fr && (
                                            <p className="article-subtitle">{post.subtitle_fr}</p>
                                        )}

                                        {post.title_fr && (
                                            <h3 className="article-title">{post.title_fr}</h3>
                                        )}
                                    </div>
                                    <div className="img">
                                        <Image 
                                            priority={i === 0}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 400px"
                                            src={`${API_URL + post.image}`}
                                            alt={post.title_fr}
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