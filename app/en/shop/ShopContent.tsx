
"use client";


import './shop.css';
import { useEffect, useState, useCallback, useMemo, useContext } from "react";
import Link from "next/link";
const SortByDropdown = dynamic(() => import('@/app/components/english/Filter/SortByDropdown'), { ssr: false });

import { CartContext } from '@/app/CartContext';
import Image from 'next/image';
import dynamic from 'next/dynamic';






interface Product {
    id: number;
    slug: string;
    name: string;
    image: string;
    price: number;
    discount: number;
    sold: number;
    stock: number;
    size: number;
    color: string;
    category: number;

}

interface CategoryInter {
    id_category: number;
    name: string;
    product_count: number;

}

interface Color {
    color: string;
    count: number;
}

interface Size {
    sizeName: string;
    count: number;
}

function getNewPrice(price: number, disc: number): string {
    const oldPrice = price;
    const discount = disc;

    if (!oldPrice || !discount || discount === 0) return oldPrice.toFixed(2);

    const newPrice = oldPrice - (oldPrice * discount) / 100;
    return newPrice.toFixed(2);
}

const ShopContent = () => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const [searchActive, setSearchActive] = useState(false);
    const [sortOption, setSortOption] = useState("");

    const [category, setCategory] = useState(0);
    const [color, setColor] = useState("All");
    const [size, setSize] = useState("All");



    const [rawProducts, setRawProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<CategoryInter[]>([]);
    const [colors, setColors] = useState<Color[]>([]);
    const [sizes, setSizes] = useState<Size[]>([]);

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [categoryname, setCategoryName] = useState("");

    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [totalProducts, setTotalProducts] = useState(0);
    const [categoryTotal, setCategoryTotal] = useState(0);


    const [min, setMin] = useState(0);
    const [max, setMax] = useState(1350);

    const [maxR, setMaxR] = useState(0);
    const [minR, setMinR] = useState(0);
    const minLimit = 0;
    const maxLimit = 2500;

    const handleMinChange = (e: any) => setMin(Math.min(Number(e.target.value), max - 1));
    const handleMaxChange = (e: any) => setMax(Math.max(Number(e.target.value), min + 1));

    const handleMaxMinChange = () => {
        setMinR(min)
        setMaxR(max)
    };

    // Load categories/colors/sizes
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [catRes, colRes, sizeRes] = await Promise.all([
                    fetch(`${API_URL}/api/categories/product`),
                    fetch(`${API_URL}/api/products/colors`),
                    fetch(`${API_URL}/api/products/sizes`)
                ]);

                const catData = await catRes.json();
                const colData = await colRes.json();
                const sizeData = await sizeRes.json();

                setCategories(catData);
                const totalProducts = catData.reduce((sum: any, c: { product_count: any; }) => sum + (c.product_count || 0), 0);
                setCategoryTotal(totalProducts)
                setColors(colData);
                setSizes(sizeData);


            } catch (err) {
                console.error(err);
            }
        };

        fetchData();


    }, [API_URL]);

    // Fetch products
    const fetchProducts = useCallback(async () => {
        try {
            const res = await fetch(
                `${API_URL}/api/products/search/page/${page}?q=${search}&minPrice=${min}&maxPrice=${max}&category=${category}&color=${color}&size=${size}`
            );
            const data = await res.json();
            console.log(
                `${API_URL}/api/products/search/page/${page}?q=${search}&minPrice=${min}&maxPrice=${max}&category=${category}&color=${color}&size=${size}`


            )


            setRawProducts(data.products);
            setTotalPages(data.totalPages);
            setTotalItems(data.totalItems);

        } catch (err) {
            console.error(err);
        }

    }, [API_URL, page, search, minR, maxR, category, color, size]);

    useEffect(() => {
        fetchProducts();
        window.scrollTo({
            top: 0,
            behavior: 'smooth', // optional for smooth scrolling
        });
    }, [fetchProducts]);

    // Sorted products
    const sortedProducts = useMemo(() => {
        let sorted = [...rawProducts];

        if (sortOption === "az") {
            sorted.sort((a, b) => a.name.localeCompare(b.name));
        }

        if (sortOption === "priceLowHigh") {
            sorted.sort((a, b) =>
                parseFloat(getNewPrice(a.price, a.discount)) -
                parseFloat(getNewPrice(b.price, b.discount))
            );
        }

        if (sortOption === "priceHighLow") {
            sorted.sort((a, b) =>
                parseFloat(getNewPrice(b.price, b.discount)) -
                parseFloat(getNewPrice(a.price, a.discount))
            );
        }

        return sorted;

    }, [rawProducts, sortOption]);


    const cart = useContext(CartContext);

    if (!cart) return null; // safety check

    return (
        <section className="shop-page" id="sale">

            < div className="container" >
                <div className="row">

                    {/* Sidebar */}
                    <aside className="filter-side">
                        {/* Categories */}
                        <div className="box">
                            <div className="head"><h4>Collection</h4></div>
                            <div className="content">
                                <button
                                    key='0'
                                    className={`link-btn ${category == 0 ? "active" : ""}`}
                                    onClick={() => { setCategory(0); setPage(1); }}
                                    aria-label='all'
                                >
                                    All <span className="count">({categoryTotal})</span>
                                </button>
                                {categories.map(c => (
                                    <button
                                        key={c.id_category}
                                        className={`link-btn ${category == c.id_category ? "active" : ""}`}
                                        onClick={() => { setCategory(c.id_category); setCategoryName(c.name); setPage(1); }}
                                        aria-label={c.name}

                                    >
                                        {c.name} <span className="count">({c.product_count})</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Colors */}
                        <div className="box">
                            <div className="head"><h4>Colors</h4></div>
                            <div className="content">
                                {colors.map(c => (
                                    <button
                                        key={c.color}
                                        className={`link-btn ${color === c.color ? "active" : ""}`}
                                        onClick={() => { setColor(c.color); setPage(1); }}
                                    >
                                        {c.color} <span className="count">({c.count})</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sizes */}
                        <div className="box">
                            <div className="head"><h4>Sizes</h4></div>
                            <div className="content">
                                {sizes.map(s => (
                                    <button
                                        key={s.sizeName}
                                        className={`link-btn ${size === s.sizeName ? "active" : ""}`}
                                        onClick={() => { setSize(s.sizeName); setPage(1); }}
                                    >
                                        {s.sizeName} <span className="count">({s.count})</span>
                                    </button>
                                ))}
                            </div>
                        </div>


                        <div className="box">
                            <div className="head"><h4>Prix</h4></div>
                            <div className="slider-en">
                                <input type="range" min={minLimit} max={maxLimit} value={min} onChange={handleMinChange} className="thumb thumb-left" aria-label="Prix Minimum" />
                                <input type="range" min={minLimit} max={maxLimit} value={max} onChange={handleMaxChange} className="thumb thumb-right" aria-label="Prix Maximum" />
                                <div className="slider-track"></div>
                                <div className="slider-range" style={{ left: `${(min / maxLimit) * 100}%`, width: `${((max - min) / maxLimit) * 100}%` }}></div>
                            </div>

                            <div className="line-prices en">

                                <button className="btn-go" onClick={handleMaxMinChange}>Confirm!</button>
                                <div className="inputs">
                                    <span className="cur">MAD</span><span>{max}</span><strong>-</strong>
                                    <span className="cur">MAD</span><span>{min}</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Page */}
                    <div className="main-page">
                        {/* Filters Row */}
                        <div className="heading">
                            <div className="line">
                                <h1 className="title">Store</h1>
                                <div className="choices">
                                    {category !== 0 && <button className="choice" onClick={() => setCategory(0)}>{categoryname} <span>×</span></button>}
                                    {color !== "All" && <button className="choice" onClick={() => setColor("All")}>{color} <span>×</span></button>}
                                    {size !== "All" && <button className="choice" onClick={() => setSize("All")}>{size} <span>×</span></button>}
                                </div>
                            </div>

                            <div className="filter-row">
                                <div className="filter-left">
                                    <span>Discover {sortedProducts.length} items out of the ({totalItems}) available</span>
                                </div>

                                <div className="filter-right">
                                    <div className="search-content">
                                        <div className={`search-box ${searchActive ? "active" : ""}`}>
                                            <input
                                                type="text"
                                                className="inputi"
                                                placeholder="Search..."
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                            />
                                            <button className="icon" aria-label="Search.." onClick={() => setSearchActive(!searchActive)}>
                                                <i className="icon-dark-search"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <span className="space">|</span>
                                    <div className="sort-content">
                                        <SortByDropdown onSelect={setSortOption} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Products */}
                        <div className="products-items">
                            {sortedProducts.map((product, i) => (
                                <div key={product.id} className="product-box">
                                    <Link href={`/en/product/${product.slug}`}>
                                        <div className="image">
                                            <Image width={300} priority={i === 0} height={300} src={`${API_URL}${product.image}`} alt={product.name} />
                                        </div>
                                    </Link>

                                    <div className="meta">
                                        <h2 className="product-name">
                                            <Link href={`/en/product/${product.slug}#top`}>
                                                {product.name}
                                            </Link>
                                        </h2>
                                        <div className="subtitle">{product.color}
                                            {product.size > 0 && (
                                                <span> • {product.size} L</span>
                                            )}
                                        </div>
                                        <p className="price">{getNewPrice(product.price, product.discount)} <small>MAD</small></p>
                                        {product.discount > 0 &&
                                            <p className="old">{product.price} <small>MAD</small></p>
                                        }
                                    </div>

                                    <div className="icons">
                                        <button className="icon icon-wish" aria-label="Add to Wishlist" onClick={() => cart.addToWishlist(product.id)}>
                                            <i className="icon-dark-heart"></i>
                                        </button>
                                        {product.stock > product.sold ?
                                            <button
                                                className="icon icon-cart"
                                                aria-label="Add to Cart"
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
                            ))}
                            {/* placeholders to keep grid shape */}
                            {Array.from({ length: Math.max(0, 6 - sortedProducts.length) }).map((_, i) => (
                                <div key={i} className="product-box-b"></div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <nav className="pagination">
                            <span className="btns">
                                <button disabled={page <= 1} className={page <= 1 ? "btn btn-disabled" : "btn"} aria-label="Precdent Page" onClick={() => setPage(page - 1)}>
                                    <div className="icon"><i className="icon-dark-chevron left"></i></div>
                                </button>
                            </span>
                            {page - 1 > 0 &&
                                <button className="btn" onClick={() => setPage(page - 1)}>
                                    {page - 1}
                                </button>
                            }

                            <div className="btn active"><strong>{page}</strong></div>

                            {page < totalPages &&
                                <button className="btn" onClick={() => setPage(page + 1)}>
                                    {page + 1}
                                </button>
                            }

                            <span className="btns">
                                <button disabled={page >= totalPages} className={page >= totalPages ? "btn btn-disabled" : "btn"} aria-label="Next Page" onClick={() => setPage(page + 1)}>
                                    <div className="icon"><i className="icon-dark-chevron right"></i></div>
                                </button>
                            </span>
                        </nav>
                    </div>
                </div>
            </div >

        </section>
    )
};

export default ShopContent;
