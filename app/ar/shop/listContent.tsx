"use client";

import { useState, useMemo, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { CartContext } from "@/app/CartContext";
import HeaderSlim from "@/app/components/arabic/Header/HeaderSlim";
const SortByDropdown = dynamic(() => import('@/app/components/arabic/Filter/SortByDropdown'), { ssr: false });

// Chargement dynamique des composants version arabe
const Services = dynamic(() => import('@/app/components/arabic/Lists/Services'), { ssr: false });
const Footer = dynamic(() => import('@/app/components/arabic/Footer/Footer'), { ssr: false });

interface Product {
    id: number;
    slug: string;
    category: string;
    name_ar: string; // Changed from name_fr
    image: string;
    price: number;
    discount: number;
    sold: number;
    stock: number;
    size: number;
    color_ar: string; // Changed from color_fr
}

interface ProductWithPrice extends Product {
    finalPrice: number;
}

interface Props {
    products: Product[];
    titleName: string;
}

const ListContent: React.FC<Props> = ({ products, titleName }) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL!;
    const cart = useContext(CartContext);

    const [sortOption, setSortOption] = useState("");

    if (!cart) return null;

    const productsWithPrice: ProductWithPrice[] = useMemo(() => {
        return products.map((p: Product) => {
            const price = Number(p.price);
            const discount = Number(p.discount);
            return {
                ...p,
                price,
                discount,
                finalPrice: discount > 0 ? price - (price * discount) / 100 : price
            };
        });
    }, [products]);

    const totalItems = productsWithPrice.length;

    // Tri des produits (Sorting)
    const sortedProducts = useMemo(() => {
        const sorted = [...productsWithPrice];
        if (sortOption === "az") sorted.sort((a, b) => a.name_ar.localeCompare(b.name_ar));
        if (sortOption === "priceLowHigh") sorted.sort((a, b) => a.finalPrice - b.finalPrice);
        if (sortOption === "priceHighLow") sorted.sort((a, b) => b.finalPrice - a.finalPrice);
        return sorted;
    }, [productsWithPrice, sortOption]);

    const visibleProducts = useMemo(() => sortedProducts.slice(0, 8), [sortedProducts]);

    return (
        <div dir="rtl"> {/* Added RTL wrapper */}
            <HeaderSlim />

            <div className="breadcrumb ar">
                <ul className="container">
                    <li>
                        <Link href="/ar">الرئيسية</Link>
                    </li>
                    <li>
                        <Link href="/ar/shop">المتجر</Link>
                    </li>
                    <li>
                        <span className="title-link">{titleName}</span>
                    </li>
                </ul>
            </div>

            <section className="shop-page">
                <div className="container">
                    <div className="main-page">

                        {/* Heading */}
                        <div className="heading heading-small">
                            <div className="line">
                                <h1 className="title">{titleName}</h1>
                            </div>

                            <div className="filter-row">
                                <div className="filter-left">
                                    <span>
                                        اكتشف {totalItems} منتجات من أصل ({totalItems}) متوفرة
                                    </span>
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
                                <div key={product.id} className="product-box">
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
                                            {product.finalPrice.toFixed(2)} <small>د.م</small>
                                        </p>

                                        {product.discount > 0 && (
                                            <p className="old" title={`${product.price.toFixed(2)} درهم`}>
                                                {product.price.toFixed(2)} <small>د.م</small>
                                            </p>
                                        )}

                                    </div>
                                    <div className="icons ar">
                                        <button className="icon icon-wish" aria-label="إضافة للمفضلة" onClick={() => cart.addToWishlist(product.id)}>
                                            <i className="icon-dark-heart"></i>
                                        </button>
                                        {product.stock > product.sold ? (
                                            <button className="icon icon-cart" aria-label="إضافة للسلة" 
                                            onClick={() => cart.addToCartlist(product.id, product.name_ar, product.price)}

                                            >
                                                <i className="icon-dark-shopping"></i>
                                            </button>
                                        ) : <span />}
                                    </div>

                                    {product.stock <= product.sold && (
                                        <div className="sold ar">نفد من المخزن</div>
                                    )}
                                </div>
                            ))}

                            {Array.from({ length: Math.max(0, 6 - visibleProducts.length) }).map((_, i) => (
                                <div key={i} className="product-box-b"></div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            <Services />
            <Footer />
        </div>
    );
};

export default ListContent;