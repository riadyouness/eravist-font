"use client";

import './blogpage.css'
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Post {
    id: number;
    slug: string;
    title: string;
    subtitle: string;
    title_ar: string; // Changed from title_fr
    subtitle_ar: string; // Changed from subtitle_fr
    image: string;
}

export default function BlogContent() {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const [posts, setPosts] = useState<Post[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const postsPerPage = 8;

    const fetchPosts = async (page: number) => {
        try {
            // Updated endpoint to pull from Arabic posts if your API is structured that way
            const response = await fetch(`${API_URL}/api/posts/pages?page=${page}&limit=${postsPerPage}`);
            const data = await response.json();

            setPosts(data.posts);
            setTotalPages(Math.ceil(data.total / postsPerPage));
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchPosts(currentPage);
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    }, [currentPage]);

    return (
        <section className="blogPage ar">
            <div className="container">
                <div className="heading">
                    <h2 className='title ar'>
                        <span>أخبار الهايكنغ والحقائب</span>
                    </h2>
                    <button className="btn-read-more">
                        المقالات الجديدة
                    </button>
                </div>

                {posts.length > 0 && (
                    <div className="blog-items">
                        {posts.map((post: Post, i) => (
                            <article className="article-card" key={post.id}>
                                <Link href={`/ar/blog/post/${post.slug}`} className="article-link">
                                    <div className="article-content">
                                        {post.subtitle_ar && (
                                            <p className="article-subtitle">{post.subtitle_ar}</p>
                                        )}
                                        <h2 className="article-title">{post.title_ar}</h2>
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
                )}
            </div>

            <div className="pagination">
                <button
                    className='btn next'
                    aria-label='السابق'
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                    <i className="icon-dark-chevron"></i>
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        aria-label={'صفحة المدونة-' + (i + 1)}
                        key={i}
                        className={currentPage === i + 1 ? 'btn active' : 'btn'}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    aria-label='التالي'
                    className='btn  previous'
                >
                    <i className="icon-dark-chevron"></i>
                </button>
            </div>
        </section>
    );
}