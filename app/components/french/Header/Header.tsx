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
   const [langCode, setLangCode] = useState<string>("fr");
   const [langLabel, setLangLabel] = useState<string>("Français");
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
      const res = await fetch(`${API_URL}/api/categories/product/fr`);
      const data = await res.json();
      const firstThreeAndLast: any = Array.isArray(data) && data.length > 0
         ? [...data.slice(0, 3), data[data.length - 1]]
         : [];
      firstThreeAndLast.forEach((c: any) => {
         c.name_fr = c.name_fr.replace("sac à dos", "").replace("de", "").trim();
      });
      console.log(firstThreeAndLast)
      console.log(data)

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
      setLangCode('fr');
      setLangLabel('Français');
      Cookies.set("lang", 'fr', { expires: 400, path: "/" });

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
      <div>
         {!isHActive && <TopAnnouncement />}

         <div className={`header ${isHActive ? 'active' : ''}`}>
            <div className="container cat-lang">
               <div className="row-links">
                  <div className="col-sections">
                     <div className="links">
                        {categories.map((c: any) => (
                           <Link className="link" key={c.slug} href={"/fr/category/" + c.slug} data-discover="true">{c.name_fr && c.name_fr.replace('Sac à dos', '').trim()}</Link>
                        ))}
                     </div>
                  </div>
                  <div className="col-shipping">

                     <Link href={'/fr/about/shipping-policy'} className='link'>
                        Livraison partout au <strong>Maroc</strong>
                     </Link>
                     <small>/</small>
                     <Link href={'/fr/checkout/track-order/your-order'} className='link'>
                        Suivez vos commandes <span aria-label='track-order'><i className="icon-white-zoom"></i></span>
                     </Link>
                  </div>
               </div>
            </div>

            <div className="container">
               <div className="row-main">
                  <span className="menu" onClick={() => setMenuActive(true)}>
                     {isHActive ? <i className="icon-dark-menu"></i> : <i className="icon-menu"></i>}
                  </span>

                  <div className="logo">
                     <Link className="logo-link" href="/fr" data-discover="true">
                        {isHActive ?
                           <img width="24" alt="Eravist Logo" src="/logo.svg" /> :
                           <img width="24" alt="Eravist Logo" src="/logo-light.svg" />
                        }
                        <div className="strong">Eravist</div>
                     </Link>
                  </div>

                  <nav className="navigation">
                     <Link className="link" href="/fr" data-discover="true">Accueil</Link>
                     <Link className="link" href="/fr/shop/arrivals" data-discover="true">Nouveautés</Link>
                     <Link className="link" href="/fr#collection" data-discover="true">Collections</Link>
                     <Link className="link" href="/fr/blog" data-discover="true">Blog</Link>
                     <Link className="link" href="/fr/shop/premium" data-discover="true">Premium</Link>
                     <Link className="discounts" href="/fr/shop/discounts" data-discover="true">Promotions</Link>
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
                              <div onClick={() => changeLanguage('ar')}>العربي</div>
                           </div>
                        </span>
                     </div>

                     <div className="ms-none">
                        <Link href="/fr/shop/" aria-label="Rechercher des produits">
                           <div className="icon">
                              {isHActive ? <i className="icon-dark-search"></i> : <i className="icon-search"></i>}
                           </div>
                        </Link>
                     </div>

                     <span className="icon" onClick={() => setWishActive(true)}>
                        {isHActive ? <i className="icon-dark-heart"></i> : <i className="icon-heart"></i>}
                        <span className="count">{wishlist.length}</span>
                     </span>

                     <div className="icon" onClick={() => setCartActive(true)}>
                        {isHActive ? <i className="icon-dark-shopping"></i> : <i className="icon-shopping"></i>}
                        <span className="count">{cartlist.length}</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Mobile Menu */}
         <div ref={menuRef} className={`navigator ${menuActive ? 'active' : ''}`}>
            <span className="close_icon" onClick={() => setMenuActive(false)}>
               <i className="icon-dark-plus"></i>
            </span>
            <div className="content">
               <nav className='col-links'>
                  <Link className="link" href="/fr" data-discover="true">Accueil</Link>
                  <Link className="link" href="/fr/shop/arrivals" data-discover="true">Nouveautés</Link>
                  <Link className="link" href="/fr#collection" data-discover="true">Collections</Link>
                  <Link className="link" href="/fr/blog" data-discover="true">Blog</Link>
                  <Link className="link" href="/fr/shop/premium" data-discover="true">Premium</Link>
                  <Link className="discounts" href="/fr/shop/discounts" data-discover="true">Promotions</Link>
               </nav>
            </div>
            <div className="col-lang">
               <div className='line' onClick={() => changeLanguage('en')}>English</div>
               <div className='line' onClick={() => changeLanguage('fr')}>Français</div>
               <div className='line' onClick={() => changeLanguage('ar')}>العربي</div>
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