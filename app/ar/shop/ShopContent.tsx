"use client";

import './shop.css';
import { useEffect, useState, useCallback, useMemo, useContext } from "react";
import Link from "next/link";
import { CartContext } from '@/app/CartContext';
import Image from 'next/image';
import dynamic from 'next/dynamic';

const SortByDropdown = dynamic(() => import('@/app/components/arabic/Filter/SortByDropdown'), { ssr: false });

interface Product {
    id: number;
    slug: string;
    name: string;
    name_ar: string; // Changed from name_fr
    image: string;
    price: number;
    discount: number;
    sold: number;
    stock: number;
    size: number;
    color: string;
    color_ar: string; // Changed from color_fr
    category: number;
}

interface CategoryInter {
    id_category: number;
    name: string;
    name_ar: string; // Changed from name_fr
    product_count: number;
}

interface Color {
    color: string;
    color_ar: string; // Changed from color_fr
    count: number;
}

interface Size {
    sizeName: string;
    sizeName_ar: string; // Changed from sizeName_fr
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
    const [color_ar, setColor_ar] = useState("الكل");
    const [size, setSize] = useState("All");
    const [size_ar, setSize_ar] = useState("الكل");

    const [min, setMin] = useState(10);
    const [max, setMax] = useState(1550);
    const [minR, setMinR] = useState(10);
    const [maxR, setMaxR] = useState(1550);
    const minLimit = 0;
    const maxLimit = 2000;

    const [rawProducts, setRawProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<CategoryInter[]>([]);
    const [colors, setColors] = useState<Color[]>([]);
    const [sizes, setSizes] = useState<Size[]>([]);

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [categoryname, setCategoryName] = useState("");

    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [categoryTotal, setCategoryTotal] = useState(0);

    const handleMinChange = (e: any) => setMin(Math.min(Number(e.target.value), max - 1));
    const handleMaxChange = (e: any) => setMax(Math.max(Number(e.target.value), min + 1));

    const handleMaxMinChange = () => {
        setMinR(min)
        setMaxR(max)
    };
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [catRes, colRes, sizeRes] = await Promise.all([
                    fetch(`${API_URL}/api/categories/product/ar`), // API changed to ar
                    fetch(`${API_URL}/api/ar/products/colors`),    // API changed to ar
                    fetch(`${API_URL}/api/ar/products/sizes`)      // API changed to ar
                ]);
                const catData = await catRes.json();
                const colData = await colRes.json();
                const sizeData = await sizeRes.json();

                setCategories(catData);
                const totalProducts = catData.reduce((sum: any, c: { product_count: any; }) => sum + (c.product_count || 0), 0);
                setCategoryTotal(totalProducts)
                setColors(colData);
                setSizes(sizeData);
            } catch (err) { console.error(err); }
        };
        fetchData();
    }, [API_URL]);

    const fetchProducts = useCallback(async () => {
        try {
            const res = await fetch(
                `${API_URL}/api/ar/products/search/page/${page}?q=${search}&minPrice=${minR}&maxPrice=${maxR}&category=${category}&color=${color}&size=${size}`
            );
            const data = await res.json();
            setRawProducts(data.products);
            setTotalPages(data.totalPages);
            setTotalItems(data.totalItems);
        } catch (err) { console.error(err); }
    }, [API_URL, page, search, minR, maxR, category, color, size]);

    useEffect(() => {
        fetchProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [fetchProducts]);

    const sortedProducts = useMemo(() => {
        let sorted = [...rawProducts];
        if (sortOption === "az") sorted.sort((a, b) => a.name_ar.localeCompare(b.name_ar));
        if (sortOption === "priceLowHigh") sorted.sort((a, b) => parseFloat(getNewPrice(a.price, a.discount)) - parseFloat(getNewPrice(b.price, b.discount)));
        if (sortOption === "priceHighLow") sorted.sort((a, b) => parseFloat(getNewPrice(b.price, b.discount)) - parseFloat(getNewPrice(a.price, a.discount)));
        return sorted;
    }, [rawProducts, sortOption]);

    const cart = useContext(CartContext);
    if (!cart) return null;

    return (
        <section className="shop-page" id="sale" dir="rtl"> {/* Added dir="rtl" for Arabic layout */}
            <div className="container">
                <div className="row">
                    {/* Sidebar */}
                    <aside className="filter-side-ar">
                        <div className="box">
                            <div className="head"><h4>الأقسام</h4></div>
                            <div className="content">
                                <button
                                    className={`link-btn ${category == 0 ? "active" : ""}`}
                                    onClick={() => { setCategory(0); setPage(1); }}
                                >
                                    الكل <span className="count">({categoryTotal})</span>
                                </button>
                                {categories.map(c => (
                                    <button
                                        key={c.id_category}
                                        className={`link-btn ${category == c.id_category ? "active" : ""}`}
                                        onClick={() => { setCategory(c.id_category); setCategoryName(c.name_ar); setPage(1); }}
                                    >
                                        {c.name_ar} <span className="count">({c.product_count})</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="box">
                            <div className="head"><h4>الألوان</h4></div>
                            <div className="content">
                                {colors.map(c => (
                                    <button
                                        key={c.color}
                                        className={`link-btn ${color === c.color ? "active" : ""}`}
                                        onClick={() => { setColor(c.color); setColor_ar(c.color_ar); setPage(1); }}
                                    >
                                        {c.color_ar} <span className="count">({c.count})</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="box">
                            <div className="head"><h4>المقاسات</h4></div>
                            <div className="content">
                                {sizes.map(s => (
                                    <button
                                        key={s.sizeName}
                                        className={`link-btn ${size === s.sizeName ? "active" : ""}`}
                                        onClick={() => { setSize(s.sizeName); setSize_ar(s.sizeName_ar); setPage(1); }}
                                    >
                                        {s.sizeName_ar} <span className="count">({s.count})</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="box" >
                            <div className="head"><h4>السعر</h4></div>
                            <div className="slider" >
                                <input
                                    type="range"
                                    min={minLimit}
                                    max={maxLimit}
                                    value={min}
                                    onChange={handleMinChange}
                                    className="thumb thumb-left"
                                    aria-label="السعر الأدنى"
                                />

                                <input
                                    type="range"
                                    min={minLimit}
                                    max={maxLimit}
                                    value={max}
                                    onChange={handleMaxChange}
                                    className="thumb thumb-right"
                                    aria-label="السعر الأقصى"
                                />

                                <div className="slider-track"></div>

                                <div
                                    className="slider-range"
                                    style={{
                                        right: `${(min / maxLimit) * 100}%`,
                                        width: `${((max - min) / maxLimit) * 100}%`
                                    }}
                                ></div>
                            </div>

                            <div className="line-prices ar">
                                <div className="inputs">
                                    {/* الحد الأدنى */}
                                    <span title={`${min} درهم`}>{min}</span>
                                    <span className="cur" title="درهم"> د.م</span>
                                    <strong>-</strong>
                                    {/* الحد الأعلى */}
                                    <span title={`${max} درهم`}>{max}</span>
                                    <span className="cur" title="درهم"> د.م</span>
                                </div>

                                <button className="btn-go" onClick={handleMaxMinChange}>تأكيد!</button>
                            </div>

                        </div>
                    </aside>

                    {/* Main Page */}
                    <div className="main-page">
                        <div className="heading">
                            <div className="line">
                                <h1 className="title">المتجر</h1>
                                <div className="choices">
                                    {category !== 0 && <button className="choice" onClick={() => setCategory(0)}>{categoryname} <span>×</span></button>}
                                    {color !== "All" && <button className="choice" onClick={() => setColor("All")}>{color_ar} <span>×</span></button>}
                                    {size !== "All" && <button className="choice" onClick={() => setSize("All")}>{size_ar} <span>×</span></button>}
                                </div>
                            </div>

                            <div className="filter-row">
                                <div className="filter-left">
                                    <span>اكتشف {sortedProducts.length} منتجات من أصل ({totalItems}) متوفرة</span>
                                </div>

                                <div className="filter-right">
                                    <div className="search-content">
                                        <div className={`search-box ${searchActive ? "active" : ""}`}>
                                            <input
                                                type="text"
                                                className="inputi"
                                                placeholder="بحث..."
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                            />
                                            <button className="icon" aria-label="بحث" onClick={() => setSearchActive(!searchActive)}>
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

                        {/* Products Grid */}
                        <div className="products-items products-items-4">
                            {sortedProducts.map((product, i) => (
                                <div key={product.id} className="product-box ar">
                                    <Link href={`/ar/product/${product.slug}`}>
                                        <div className="image">
                                            <Image width={300} priority={i === 0} height={300} src={`${API_URL}${product.image}`} alt={product.name_ar} />
                                        </div>
                                    </Link>

                                    <div className="meta">
                                        <h2 className="product-name">
                                            <Link href={`/ar/product/${product.slug}#top`}>
                                                {product.name_ar}
                                            </Link>
                                        </h2>

                                        <div className="subtitle">
                                            {product.color_ar}
                                            {product.size > 0 && (
                                                <span> • {product.size} لتر</span>
                                            )}
                                        </div>

                                        <p className="price">{getNewPrice(product.price, product.discount)}
                                            <small title="درهم"> د.م</small>
                                        </p>
                                        {product.discount > 0 &&
                                            <p className="old">{product.price}
                                                <small title="درهم"> د.م</small>
                                            </p>}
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
                            {Array.from({ length: Math.max(0, 6 - sortedProducts.length) }).map((_, i) => (
                                <div key={i} className="product-box-b"></div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <nav className="pagination">
                            <span className="btns">
                                <button disabled={page <= 1} className={page <= 1 ? "btn btn-disabled" : "btn"} aria-label="الصفحة السابقة" onClick={() => setPage(page - 1)}>
                                    <div className="icon"><i className="icon-dark-chevron right"></i></div>
                                </button>
                            </span>
                            {page - 1 > 0 && <button className="btn" onClick={() => setPage(page - 1)}>{page - 1}</button>}
                            <div className="btn active"><strong>{page}</strong></div>
                            {page < totalPages && <button className="btn" onClick={() => setPage(page + 1)}>{page + 1}</button>}
                            <span className="btns">
                                <button disabled={page >= totalPages} className={page >= totalPages ? "btn btn-disabled" : "btn"} aria-label="الصفحة التالية" onClick={() => setPage(page + 1)}>
                                    <div className="icon"><i className="icon-dark-chevron left"></i></div>
                                </button>
                            </span>
                        </nav>
                    </div>
                </div>
            </div>
        </section>
    )
};

export default ShopContent;