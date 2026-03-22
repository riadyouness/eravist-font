"use client";

import { useState, useMemo, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { CartContext } from "@/app/CartContext";
import parse from "html-react-parser";

// Lazy load SortByDropdown pour réduire le TBT
const SortByDropdown = dynamic(() => import('@/app/components/arabic/Filter/SortByDropdown'), { ssr: false });

interface Product {
    id: number;
    slug: string;
    category: string;
    name: string;
    name_ar: string; // Changé de name_fr à name_ar
    image: string;
    price: number;
    discount: number;
    size: number;
    color: string;
    color_ar: string; // Ajouté pour la traduction des couleurs
    stock: string;
    sold: string;
}

interface Post {
    id: number;
    slug: string;
    title: string;
    image: string;
    content: string;
}



interface ProductWithPrice extends Product {
    finalPrice: number;
}

interface Props {
    initialProducts: Product[];
    categoryName: string;
    article: Post;

}



const SectionContentAr = ({ initialProducts, categoryName, article }: Props) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL!;
    const cart = useContext(CartContext);
    if (!cart) return null;

    const [sortOption, setSortOption] = useState("");

    const productsWithPrice: ProductWithPrice[] = useMemo(() => {
        return initialProducts.map(p => {
            const price = Number(p.price);
            const discount = Number(p.discount);
            return {
                ...p,
                price,
                discount,
                finalPrice: discount > 0 ? price - (price * discount) / 100 : price
            };
        });
    }, [initialProducts]);

    const totalItems = productsWithPrice.length;

    // ===============================
    // Tri
    // ===============================
    const sortedProducts = useMemo(() => {
        const sorted = [...productsWithPrice];
        if (sortOption === "az") sorted.sort((a, b) => a.name_ar.localeCompare(b.name_ar));
        if (sortOption === "priceLowHigh") sorted.sort((a, b) => a.finalPrice - b.finalPrice);
        if (sortOption === "priceHighLow") sorted.sort((a, b) => b.finalPrice - a.finalPrice);
        return sorted;
    }, [productsWithPrice, sortOption]);

    const visibleProducts = useMemo(() => sortedProducts.slice(0, 8), [sortedProducts]);

    return (
        <section className="shop-page" dir="rtl"> {/* Ajout de dir="rtl" */}
            <div className="container">
                <div className="main-page">

                    {/* Titre et Filtres */}
                    <div className="heading">
                        <div className="line">
                            <h1 className="title">{categoryName}</h1>
                        </div>

                        <div className="filter-row">
                            <div className="filter-left">
                                {totalItems > 1 &&
                                    <span>
                                        اكتشف {totalItems} منتجات في  <strong>{categoryName} </strong> متوفرة حالياً
                                    </span>
                                }
                            </div>

                            <div className="filter-right">
                                <div className="sort-content">
                                    <SortByDropdown onSelect={setSortOption} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="products-items products-items-4">
                        {visibleProducts.map((product, i) => (
                            <div className="product-box" key={product.id}>
                                {product.image &&
                                    <>
                                        <Link href={`/ar/product/${product.slug}`}>
                                            <div className="image">
                                                <Image
                                                    src={API_URL + product.image}
                                                    alt={product.name_ar}
                                                    width={390}
                                                    height={390}
                                                    priority={i === 0}
                                                    sizes="(max-width: 428px) 50vw, 25vw"
                                                />
                                            </div>
                                        </Link>

                                        <div className="meta">
                                            <h2 className="product-name">
                                                <Link href={`/ar/product/${product.slug}`}>
                                                    {product.name_ar}
                                                </Link>
                                            </h2>


                                            <div className="subtitle">
                                                {product.color_ar}
                                                {product.size > 0 && (
                                                    <span> • {product.size} لتر</span>
                                                )}
                                            </div>

                                            <p className="price" title={`${product.finalPrice.toFixed(2)} درهم`}>
                                                {product.finalPrice.toFixed(2)}
                                                <small aria-label={`${product.finalPrice.toFixed(2)} درهم`}>د.م</small>
                                            </p>

                                            {product.discount > 0 && (
                                                <p className="old" title={`${product.price.toFixed(2)} درهم`}>
                                                    {product.price.toFixed(2)}
                                                    <span aria-label={`${product.price.toFixed(2)} درهم`}>د.م</span>
                                                </p>
                                            )}

                                        </div>

                                        <div className="icons">
                                            <button
                                                className="icon icon-wish"
                                                aria-label="أضف إلى قائمة الأمنيات"
                                                onClick={() => cart.addToWishlist(product.id)}
                                            >
                                                <i className="icon-dark-heart"></i>
                                            </button>

                                            {Number(product.stock) > Number(product.sold) ? (
                                                <button
                                                    className="icon icon-cart"
                                                    aria-label="أضف إلى السلة"
                                                    onClick={() => cart.addToCartlist(product.id, product.name_ar, product.price)}
                                                >
                                                    <i className="icon-dark-shopping"></i>
                                                </button>
                                            ) : (
                                                <span></span>
                                            )}
                                        </div>

                                        {Number(product.stock) > Number(product.sold) ? (
                                            <span></span>
                                        ) : (
                                            <div className="sold ar">نفذت الكمية</div>
                                        )}
                                    </>
                                }
                            </div>

                        ))}

                        {/* Skeleton/Placeholder pour maintenir la grille */}
                        {Array.from({ length: Math.max(0, 6 - visibleProducts.length) }).map((_, i) => (
                            <div key={i} className="product-box-b"></div>
                        ))}
                    </div>

                </div>

                {article.slug &&


                    <div className="container">
                        <main className="article-category " role="main">

                            <aside className="article-media" aria-label="Post image">
                                <figure className="thumb">
                                    <div className="image">
                                        {article.image && (
                                            <Image
                                                src={`${API_URL}${article.image}`}
                                                alt={article.title}
                                                fill
                                                priority
                                                fetchPriority="high"
                                                loading="eager"
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                            />
                                        )}
                                    </div>

                                </figure>

                            </aside>

                            <article className="article-content">
                                <div className="article-heading">
                                    <h1 className="article-title">{article.title}</h1>
                                </div>

                                <section className="article-body" aria-labelledby="post-title">
                                    {parse(article.content || "")}
                                    <div className="article-footer">
                                        <Link href={"/ar/blog/post/" + article.slug} className="btn-read">اقرأ المزيد</Link>
                                    </div>
                                </section>

                            </article>

                        </main>
                    </div>

                }



            </div>
        </section>
    );
};

export default SectionContentAr;