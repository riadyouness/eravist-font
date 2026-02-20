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
    name: string;
    name_fr: string;
    image: string;
    color: string;
    color_fr: string;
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
    const [link, setLink] = useState('/fr/shop/premium');
    const [displayTitle, setDisplayTitle] = useState('');

    const fetchProducts = async () => {
        let url = `${API_URL}/api/fr/products/last`;

        // Logic for translation and routing
        if (title === 'New Arrivals') {
            setLink('/fr/shop/arrivals');
            setDisplayTitle('Nouveautés');
        } else {
            setLink('/fr/shop/best-sellers');
            setDisplayTitle('Premium');
            url = `${API_URL}/api/fr/products/premium`;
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
            console.error(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [title]);

    const cart = useContext(CartContext);
    if (!cart) return null;

    return (
        <section className="item-list">
            <div className="container">
                <div className="heading">
                    <div className="line">
                        <h2 className="title">
                            {displayTitle}
                        </h2>
                        <Link href={link} className="link">
                            Voir la Boutique
                        </Link>
                    </div>
                </div>

                <div className="content">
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
                                    <Link href={`/fr/product/${product.slug}`}>
                                        <div className="image">
                                            <Image
                                                src={`${API_URL + product.image}`}
                                                alt={product.name_fr + ' ' + product.name}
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
                                            <Link href={`/fr/product/${product.slug}`}>
                                                {product.name_fr}
                                            </Link>
                                        </h2>
                                        <div className="subtitle">{product.color_fr}
                                            {product.size > 0 && (
                                               <span> • {product.size} L</span>
                                            )}
                                        </div>
                                        <p className="price">{product.finalPrice} <small>MAD</small> </p>
                                        {product.discount > 0 && (
                                            <p className="old">{product.price} <small>MAD</small> </p>
                                        )}
                                    </div>

                                    <div className="icons">
                                        <button
                                            className="icon icon-wish"
                                            aria-label="Ajouter aux favoris"
                                            onClick={() => cart.addToWishlist(product.id)}
                                        >
                                            <i className="icon-dark-heart"></i>
                                        </button>
                                        {product.stock > product.sold ? (
                                            <button
                                                className="icon icon-cart"
                                                aria-label="Ajouter au panier"
                                                onClick={() => cart.addToCartlist(product.id, product.name_fr, product.price)}

                                            >
                                                <i className="icon-dark-shopping"></i>
                                            </button>
                                        ) : <span />}
                                    </div>

                                    {product.stock <= product.sold && (
                                        <div className="sold fr">Rupture de stock</div>
                                    )}
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}

export default ProductList;