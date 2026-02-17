"use client"; // <-- Add this at the very top


import { useContext, useEffect, useState } from 'react';
import Link from 'next/link';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { A11y, Autoplay, Navigation, Pagination, Scrollbar } from 'swiper/modules';
import { CartContext } from '@/app/CartContext';
import Image from 'next/image';
import { Span } from 'next/dist/trace';
import myLoader from '@/app/cloudinaryLoader';
interface Product {
    id: number;
    slug: string;
    name: string;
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
    title: string;
}
const ProductList: React.FC<ProductListProps> = ({ title }) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const [products, setProducts] = useState([]);
    const [link, setLink] = useState('premium')
    const [newTitle, setNewTitle] = useState('')

    const fetchProducts = async () => {
        let url = `${API_URL}/api/products/last`

        if (title == 'New Arrivals') {
            setLink('/en/shop/arrivals')
            setNewTitle('New Arrivals')
        } else {
            setLink('/en/shop/best-sellers')
            setNewTitle('Premium')
            url = `${API_URL}/api/products/premium`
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
    }, []);
    const cart = useContext(CartContext);
    if (!cart) return null;

    return (


        <section className="item-list" >
            <div className="container">

                <div className="heading">
                    <div className="line">
                        <h2 className="title">
                            {title}
                        </h2>
                        <Link href={link} className="link">
                            Go To Shop
                        </Link>
                    </div>

                </div>

                <div className="content">

                    <Swiper slidesPerView={4} modules={[Pagination, Scrollbar, A11y]}
                        spaceBetween={0}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            1224: { slidesPerView: 4 }, // large
                            944: { slidesPerView: 3 },  // medium
                            720: { slidesPerView: 2 },  // medium
                            0: { slidesPerView: 1 }     // small
                        }}
                    >


                        {products.map((product: Product) => (

                            <SwiperSlide>
                                <div key={product.id} className="product-box">
                                    <Link href={`/en/product/${product.slug}`}>

                                        <div className="image">
                                            <Image
                                                loader={myLoader}
                                                src={`${API_URL + product.image}`}
                                                alt={product.name}
                                                width={350}
                                                height={450}
                                                sizes="(max-width: 768px) 50vw, 25vw"
                                                loading="lazy"
                                                style={{ objectFit: "cover" }}
                                            />
                                        </div>
                                    </Link>
                                    <div className="meta">

                                        <h2 className="product-name ">
                                            <Link href={`/en/product/${product.slug}`}>
                                                {product.name}
                                            </Link>
                                        </h2>

                                        <div className="subtitle">{product.color}
                                            {product.size > 0 && (
                                                <span> • {product.size} L</span>
                                            )}
                                        </div>

                                        <p className="price">{product.finalPrice} <small>MAD</small> </p>
                                        <p className="old">{product.price} <small>MAD</small> </p>

                                    </div>



                                    <div className="icons">
                                        <button className="icon icon-wish" aria-label="Add to wishlist" onClick={() => cart.addToWishlist(product.id)}>
                                            <i className="icon-dark-heart"></i>
                                        </button>
                                        {product.stock > product.sold ?
                                            <button className="icon icon-cart" aria-label="Add to Cart"
                                                onClick={() => cart.addToCartlist(product.id, product.name, product.price)}
                                            >
                                                <i className="icon-dark-shopping"></i>
                                            </button>
                                            : <span></span>
                                        }

                                    </div>
                                    {product.stock > product.sold ?
                                        <span ></span>
                                        : <div className="sold">out of stock </div>
                                    }

                                </div>
                            </SwiperSlide>

                        ))}

                    </Swiper>


                </div>

            </div>
        </section>



    )
}

export default ProductList