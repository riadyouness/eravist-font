"use client";

import { useContext, useEffect, useState } from 'react';
import Link from 'next/link';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { A11y, Pagination, Scrollbar } from 'swiper/modules';
import { CartContext } from '@/app/CartContext';
import Image from 'next/image';

interface Product {
    id: number;
    slug: string;
    name_ar: string;
    image: string;
    color_ar: string;
    size: number;
    price: number;
    discount: number;
    finalPrice: number;
    sold: number;
    stock: number;
}

interface ProductListProps {
    title: string;
}

const ProductList: React.FC<ProductListProps> = ({ title }) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const [products, setProducts] = useState([]);
    const [link, setLink] = useState('premium');

    // ترجمة العناوين القادمة من Props
    const translatedTitle = title === 'New Arrivals' ? 'وصلنا حديثاً' : 'الأكثر مبيعاً';

    const fetchProducts = async () => {
        let url = `${API_URL}/api/ar/products/last`;

        if (title === 'New Arrivals') {
            setLink('/ar/shop/arrivals');
        } else {
            setLink('/ar/shop/best-sellers');
            url = `${API_URL}/api/ar/products/premium`;
        }



        try {
            const response = await fetch(url);
            const data = await response.json();

            const mappedProducts = data
                .slice(0, 6)
                .map((p: Product) => {
                    const price = Number(p.price);
                    const discount = Number(p.discount);

                    return {
                        ...p,
                        price: price.toFixed(2),
                        discount,
                        finalPrice:
                            discount > 0
                                ? (price - (price * discount) / 100).toFixed(2)
                                : price.toFixed(2),
                    };
                });

            setProducts(mappedProducts);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [title]);

    const cart = useContext(CartContext);
    if (!cart) return null;

    return (
        <section className="item-list" dir="rtl">
            <div className="container">
                <div className="heading">
                    <div className="line">
                        <h2 className="title ar">
                            {translatedTitle}
                        </h2>
                        <Link href={link} className="link ar">
                            ذهاب إلى المتجر
                        </Link>
                    </div>
                </div>

                <div className="content ar">
                    <Swiper
                        slidesPerView={4}
                        modules={[Pagination, Scrollbar, A11y]}
                        spaceBetween={0}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            1224: { slidesPerView: 4 },
                            944: { slidesPerView: 3 },
                            720: { slidesPerView: 2 },
                            0: { slidesPerView: 1 }
                        }}
                    >
                        {products.map((product: Product) => (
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
                                            {product.color_ar}
                                            {product.size > 0 && <span> • {product.size} لتر</span>}
                                        </div>

                                        {/* السعر الحالي */}
                                        <p className="price" title={`${product.finalPrice} درهم`}>
                                            {product.finalPrice} د.م
                                        </p>

                                        {/* السعر القديم عند وجود خصم */}
                                        {Number(product.discount) > 0 && (
                                            <p className="old" title={`${product.price} درهم`}>
                                                {product.price} د.م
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
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default ProductList;