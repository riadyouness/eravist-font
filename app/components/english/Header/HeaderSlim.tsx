"use client";
import './header.css';
import { useState, useEffect, useRef, useContext, useMemo } from "react";
import Link from "next/link";
const Cart = dynamic(() => import('./Cart/Cart'));
const WishList = dynamic(() => import('./Cart/WishList'));
import { CartContext } from '@/app/CartContext';
import Cookies from "js-cookie";
import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';

function HeaderSlim() {
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;
  const { wishlist, cartlist } = cartContext;


  const router = useRouter();
  const pathname = usePathname();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [langCode, setLangCode] = useState<string>("en");
  const [langLabel, setLangLabel] = useState<string>("English");

  const [menuActive, setMenuActive] = useState(false);
  const [cartActive, setCartActive] = useState(false);
  const [wishActive, setWishActive] = useState(false);

  const cartRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // إغلاق القوائم عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        setCartActive(false);
        setWishActive(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

 

  useEffect(() => {
    setLangCode('en');
    setLangLabel('English');
    Cookies.set("lang", 'en', { expires: 400, path: "/" });

 }, []);

 const changeLanguage = (lng: string) => {
    setLangCode(lng);
    Cookies.set("lang", lng, { expires: 400, path: "/" });
    if (pathname) {
       const segments = pathname.split('/');
       segments[1] = lng;
       const newPath = segments.join('/');
       router.push(newPath);
       window.location.assign(newPath);
       document.documentElement.dir = lng === 'ar' ? "rtl" : "ltr";

    }
 };

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

  return (
    <header>
      {/* Header Top */}
      <div className='header en active'>
        <div className="container">
          <div className="row-main">
            <span className="menu" onClick={() => setMenuActive(true)}>
              <i className="icon-dark-menu"></i>
            </span>

            <div className="logo">
              <Link href="/en" className="logo-link">
                <img width="24" alt="Eravist – Premium Backpacks & Travel Gear Logo" src="/logo.svg" />
                <div className="strong">Eravist</div>
              </Link>
            </div>

            <nav className="navigation">
              <Link className="link" href="/en" data-discover="true">Home</Link>
              <Link className="link" href="/en/shop/arrivals" data-discover="true">New Arrivals</Link>
              <Link className="link" href="/en#collection" data-discover="true">Collections</Link>
              <Link className="link" href="/en/blog" data-discover="true">Blog</Link>
              <Link className="link" href="/en/shop/premium" data-discover="true">Premium</Link>
              <Link className="discounts" href="/en/shop/discounts" data-discover="true">Discounts</Link>
            </nav>
            <div className="controls">
              <div className="ms-none">
                <span className="icon" onClick={toggleDropdown}>
                  <p className='i-lg'>
                    <i className={`icon-${langCode}`}></i>
                  </p>
                  <div className={`content_lang ${isDropdownOpen ? 'active' : ''}`}>
                    <div onClick={(e) => changeLanguage('en')}>English</div>
                    <div onClick={(e) => changeLanguage('fr')}>Français</div>
                    <div onClick={(e) => changeLanguage('ar')}>العربي</div>
                  </div>
                </span>
              </div>

              <div className="ms-none">
                <Link href="/en/shop/" aria-label="Search products">
                  <div className="icon ">
                    <i className="icon-dark-search"></i>
                  </div>
                </Link>

              </div>


              <span className="icon" onClick={() => setWishActive(true)}>
                <i className="icon-dark-heart"></i>
                <span className="count">{wishlist.length}</span>
              </span>

              <div className="icon" onClick={() => setCartActive(true)}>
                <i className="icon-dark-shopping"></i>
                <span className="count">{cartlist.length}</span>
              </div>


            </div>




          </div>
        </div>
      </div>

      {/* Mobile / Side Menu */}
      <div ref={menuRef} className={`navigator ${menuActive ? 'active' : ''}`}>
        <span className="close_icon" onClick={() => setMenuActive(false)}>
          <i className="icon-dark-plus"></i>
        </span>

        <div className="content">
          <nav className='col-links'>
            <Link className="link" href="/en" data-discover="true">Home</Link>
            <Link className="link" href="/en/shop/arrivals" data-discover="true">New Arrivals</Link>
            <Link className="link" href="/en#collection" data-discover="true">Collections</Link>
            <Link className="link" href="/en/blog" data-discover="true">Blog</Link>
            <Link className="link" href="/en/shop/premium" data-discover="true">Premium</Link>
            <Link className="discounts" href="/en/shop/discounts" data-discover="true">Discounts</Link>
          </nav>
        </div>

        <div className="col-lang">
          <div className='line' onClick={() => changeLanguage('en')}>English</div>
          <div className='line' onClick={() => changeLanguage('fr')}>Français</div>
          <div className='line' onClick={() => changeLanguage('ar')}>العربي</div>
        </div>
      </div>

      {/* Cart & Wishlist */}
      <div className="app-cart" ref={cartRef}>
        <Cart active={cartActive} onClose={() => setCartActive(false)} />
        <WishList active={wishActive} onClose={() => setWishActive(false)} />
      </div>
    </header>
  );
}

export default HeaderSlim;
