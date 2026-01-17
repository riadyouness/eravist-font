"use client";

import Link from 'next/link';
import Cookies from "js-cookie";
import './header.css';
import { useContext, useEffect, useRef, useState } from 'react';
import Cart from './Cart/Cart';
import WishList from './Cart/WishList';
import { CartContext } from '@/app/CartContext';
import TopAnnouncement from './TopAnnouncement';
import { usePathname, useRouter } from 'next/navigation';

function Header() {
   const [isHActive, setIsHActive] = useState(false);
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   const [langCode, setLangCode] = useState<string>("ar");
   const [langLabel, setLangLabel] = useState<string>("العربية");
   const [menuActive, setMenuActive] = useState<boolean>(false);
   const [cartActive, setCartActive] = useState<boolean>(false);
   const [wishActive, setWishActive] = useState<boolean>(false);
   const [categories, setCategories] = useState([]);

   const cartRef = useRef<HTMLDivElement>(null);
   const menuRef = useRef<HTMLDivElement>(null);

   const cartContext = useContext(CartContext);
   if (!cartContext) return null;
   const { wishlist, cartlist } = cartContext;

   const router = useRouter();
   const pathname = usePathname();

   useEffect(() => {
      getCategories()
   }, [])

   async function getCategories() {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${API_URL}/api/categories/product/ar`)

      const data = await res.json();
      const firstThreeAndLast: any = Array.isArray(data) && data.length > 0
         ? [...data.slice(0, 3), data[data.length - 1]]
         : [];

      firstThreeAndLast.forEach((c: any) => {
         c.name_ar = c.name_ar.replace("ظهر", "").trim();
      });
      setCategories(firstThreeAndLast);
   }

   useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
         if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
            setCartActive(false);
            setWishActive(false)
         }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
         document.removeEventListener("mousedown", handleClickOutside);
      };
   }, []);

   useEffect(() => {
   
      const handleScroll = () => {
         
         const currentScroll = window.scrollY;
         if (currentScroll > 100) {
            setIsHActive(true);
         } else if (currentScroll < 60) { 
            setIsHActive(false);
         }

      };
      
      window.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => {
         window.removeEventListener('scroll', handleScroll);
      };
   }, []);

   useEffect(() => {
      setLangCode('ar');
      setLangLabel('العربية');
      Cookies.set("lang", 'ar', { expires: 400, path: "/" });
      // تفعيل اتجاه الصفحة للعربية
      document.documentElement.dir = "rtl";
      document.documentElement.lang = "ar";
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

   function toggleDropdown() {
      setIsDropdownOpen(!isDropdownOpen)
   }

   return (
      <div dir="rtl">
         {!isHActive && <TopAnnouncement />}

         <div className={`header ar ${isHActive ? 'active' : ''}`}>
            <div className="container cat-lang">
               <div className="row-links">
                  <div className="col-sections">
                     <div className="links">
                        {categories.map((c: any) => (
                           <Link className="link" key={c.slug} href={"/ar/category/" + c.slug} data-discover="true">{c.name_ar}</Link>
                        ))}
                     </div>
                  </div>
                  <div className="col-shipping">
                     <Link href={'/ar/checkout/track-order/your-order'} className='link'> تتبع طلباتك عبر <span aria-label='track-order'><i className="icon-white-zoom"></i></span> </Link>
                     <small> / </small>
                     <Link href={'/ar/about/shipping-policy'} className='link'> التوصيل لجميع المدن في <strong>المغرب</strong></Link>
                  </div>
               </div>
            </div>

            <div className="container">
               <div className="row-main">
                  <span className="menu" onClick={() => setMenuActive(true)}>
                     {isHActive ? <i className="icon-dark-menu"></i> : <i className="icon-menu"></i>}
                  </span>

                  <div className="logo">
                     <Link className="logo-link" href="/ar" data-discover="true">
                        {isHActive ? <img width="24" alt="Eravist - شعار حقائب الظهر الممتازة" src="/logo.svg" /> : <img width="24" alt="Eravist - شعار حقائب الظهر الممتازة" src="/logo-light.svg" />}
                        <div className="strong">إرافست</div>
                     </Link>
                  </div>

                  <nav className="navigation">
                     <Link className="link" href="/ar" data-discover="true">الرئيسية</Link>
                     <Link className="link" href="/ar/shop/arrivals" data-discover="true">الأحدث</Link>
                     <Link className="link" href="/ar#collection" data-discover="true">الأقسام</Link>
                     <Link className="link" href="/ar/blog" data-discover="true">المقالات</Link>
                     <Link className="link" href="/ar/shop/premium" data-discover="true">عالي الجودة</Link>
                     <Link className="discounts" href="/ar/shop/discounts" data-discover="true">تخفيضات</Link>
                  </nav>

                  <div className="controls">
                     <div className="ms-none">
                        <span className="icon" onClick={toggleDropdown}>
                           <p className='i-lg'>
                              <i className={`icon-${langCode}`}></i>
                           </p>
                           <div className={`content_lang ${isDropdownOpen ? 'active' : ''}`}>
                              <div onClick={() => changeLanguage('en')}>English</div>
                              <div onClick={() => changeLanguage('fr')}>Français</div>
                              <div onClick={() => changeLanguage('ar')}>العربية</div>
                           </div>
                        </span>
                     </div>

                     <div className="ms-none">
                        <Link href="/ar/shop/" aria-label="بحث عن المنتجات">
                           <div className="icon">
                              {isHActive ? <i className="icon-dark-search"></i> : <i className="icon-search"></i>}
                           </div>
                        </Link>
                     </div>

                     <span className="icon" onClick={() => setWishActive(true)}>
                        {isHActive ? <i className="icon-dark-heart"></i> : <i className="icon-heart"></i>}
                        <span className="count-ar">{wishlist.length}</span>
                     </span>

                     <div className="icon" onClick={() => setCartActive(true)}>
                        {isHActive ? <i className="icon-dark-shopping"></i> : <i className="icon-shopping"></i>}
                        <span className="count-ar">{cartlist.length}</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <div ref={menuRef} className={`navigator ${menuActive ? 'active' : ''}`}>
            <span className="close_icon" onClick={() => setMenuActive(false)}>
               <i className="icon-dark-plus"></i>
            </span>

            <div className="content">
               <nav className='col-links'>
                  <Link className="link" href="/ar" data-discover="true" onClick={() => setMenuActive(false)}>الرئيسية</Link>
                  <Link className="link" href="/ar/shop/arrivals" data-discover="true" onClick={() => setMenuActive(false)}>الأحدث</Link>
                  <Link className="link" href="/ar#collection" data-discover="true" onClick={() => setMenuActive(false)}>الأقسام</Link>
                  <Link className="link" href="/ar/blog" data-discover="true" onClick={() => setMenuActive(false)}>المقالات</Link>
                  <Link className="link" href="/ar/shop/premium" data-discover="true" onClick={() => setMenuActive(false)}>عالي الجودة</Link>
                  <Link className="discounts" href="/ar/shop/discounts" data-discover="true" onClick={() => setMenuActive(false)}>تخفيضات</Link>
               </nav>
            </div>

            <div className="col-lang">
               <div className='line' onClick={() => changeLanguage('en')}>English</div>
               <div className='line' onClick={() => changeLanguage('fr')}>Français</div>
               <div className='line' onClick={() => changeLanguage('ar')}>العربية</div>
            </div>
         </div>

         <div className="app-cart" ref={cartRef}>
            <Cart active={cartActive} onClose={() => setCartActive(false)} />
            <WishList active={wishActive} onClose={() => setWishActive(false)} />
         </div>
      </div>
   );
}

export default Header;