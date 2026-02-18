"use client";

import { useContext, useMemo } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { A11y, Scrollbar } from 'swiper/modules';
import { CartContext } from '@/app/CartContext';
import Image from 'next/image';

interface Product {
    id: number;
    slug: string;
    name_ar: string;
    image: string;
    color: string;
    size: number;
    price: number;
    discount: number;
    finalPrice: number;
    sold: number;
    stock: number;
}

interface ProductListProps {
    products: Product[];
}

const ProductSimilar: React.FC<ProductListProps> = ({ products }) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "";



    const updatedProducts = useMemo(() => {
        if (!products || !Array.isArray(products)) return [];

        return products.slice(0, 6).map((p) => {
            const price = Number(p.price) || 0;
            const discount = Number(p.discount) || 0;
            const ufinalPrice = discount > 0 ? (price - (price * discount) / 100) : price;

            return {
                ...p,
                finalPrice: ufinalPrice,
            };
        });
    }, [products]);

    if (!products || products.length === 0) {
        return <div className="p-4 text-center">Loading Products...</div>;
    }
    const cart = useContext(CartContext);

    if (!cart) return null;
    if (!products || products.length === 0) return null;

    return (
        <section className="item-list" dir="rtl">
            <Swiper
                slidesPerView={2}
                modules={[Scrollbar, A11y]}
                spaceBetween={0}
                pagination={true}
                breakpoints={{
                    1224: { slidesPerView: 2 },
                    844: { slidesPerView: 2 },
                    494: { slidesPerView: 1 },
                    0: { slidesPerView: 1 }
                }}
            >
                {updatedProducts.map((product: Product) => (
                    <SwiperSlide key={product.id}>
                        <div className="product-box">
                            <Link href={`/ar/product/${product.slug}`}>
                                <div className="image">
                                    <Image
                                        src={`${API_URL + product.image}`}
                                        alt={product.name_ar}
                                        width={350}
                                        height={450}
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                        loading="lazy"
                                        style={{ objectFit: "cover" }}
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
                                    {product.color}
                                    {product.size > 0 && <span> • {product.size} لتر</span>}
                                </div>

                                {/* السعر الحالي */}
                                <p className="price" title={`${product.finalPrice.toFixed(2)} درهم`}>
                                    {product.finalPrice.toFixed(2)} د.م
                                </p>

                                {/* السعر القديم عند وجود خصم */}
                                {product.discount > 0 && (
                                    <p className="old" title={`${product.price} درهم`}>
                                        {product.price} د.م
                                    </p>
                                )}
                            </div>


                            <div className="icons">
                                <button
                                    className="icon icon-wish"
                                    aria-label="إضافة للمفضلة"
                                    onClick={() => cart.addToWishlist(product.id)}
                                >
                                    <i className="icon-dark-heart"></i>
                                </button>
                                {product.stock > product.sold ? (
                                    <button
                                        className="icon icon-cart"
                                        aria-label="إضافة إلى السلة"
                                        onClick={() => cart.addToCartlist(product.id, product.name_ar, product.price)}
                                    >
                                        <i className="icon-dark-shopping"></i>
                                    </button>
                                ) : <span />}
                            </div>

                            {product.stock <= product.sold && (
                                <div className="sold">نفد من المخزن</div>
                            )}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default ProductSimilar;