"use client";

import './footer.css';
import { useState, useMemo } from 'react';
import Link from 'next/link';

function Footer() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
  const NEXT_PUBLIC_EMAIL_2 = process.env.NEXT_PUBLIC_EMAIL_2;
  const NEXT_PUBLIC_EMAIL_3 = process.env.NEXT_PUBLIC_EMAIL_3;
  const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;


  const NEXT_PUBLIC_INSTAGRAM = process.env.NEXT_PUBLIC_INSTAGRAM;
  const NEXT_PUBLIC_FACEBOOK = process.env.NEXT_PUBLIC_FACEBOOK;
  const NEXT_PUBLIC_YOUTUBE = process.env.NEXT_PUBLIC_YOUTUBE;
  const NEXT_PUBLIC_LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN;
  const NEXT_PUBLIC_X = process.env.NEXT_PUBLIC_X;



  const [email, setEmail] = useState("");

  const t = useMemo(() => ({
    newsletter: "Newsletter",
    signup: "Sign Up",
    desc: "Sign up to receive infrequent emails about special offers and new products.",
    shop: "E-SHOP",
    about: "About",
    term: "Policies",
    contact: "CONTACT US",
    footer: `© All Rights Reserved | 2022 - ${new Date().getFullYear()} ERAVIST STORES.`,
    itemsShop: [
      { name: "Premium Backpack", link: "/en/shop/premium" },
      { name: "New Arrivals", link: "/en/shop/arrivals" },
      { name: "Best Sellers", link: "/en/shop/best-sellers" },
      { name: "Discounts", link: "/en/shop/discounts" },
      { name: "Accessoires", link: "/fr/category/accessories" },
      { name: "Shop All", link: "/en/shop" },
    ],
    aboutItems: [
      { name: "About us", link: "/en/about" },
      { name: "Our History", link: "/en/about#history" },
      { name: "Contact us", link: "/en/contact" },

    ],
    termItems: [
      { name: "Terms & Conditions", link: "/en/about/terms-conditions" },
      { name: "Privacy Policy", link: "/en/about/privacy-policy" },
      { name: "Shipping Policy", link: "/en/about/shipping-policy" },
      { name: "FAQ", link: "/en/about/FAQ" },
      { name: "Return & Refund", link: "/en/about/return-policy" },
      { name: "Customer Support", link: "/en/about/customer-support" },
    ],
    contactItems: [
      { label: "Mail", value: NEXT_PUBLIC_EMAIL },
      { label: "Phone", value: NEXT_PUBLIC_PHONE },
      { label: "CV", value: NEXT_PUBLIC_EMAIL_2 },
      { label: "Partnerships", value: NEXT_PUBLIC_EMAIL_3 },
    ]
  }), []);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Invalid email");
    try {
      await fetch(`${API_URL}/api/blacklist/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setEmail("");
      alert("Subscribed successfully!");
    } catch {
      alert("Error subscribing");
    }
  };

  return (
    <footer className="footer-main en">
      <div className="container">
        <div className="row">
          {/* Newsletter */}
          <div className="footer-col newsletter">
            <h2 className="title-col">{t.newsletter}</h2>
            <form className="newsletter-form en" onSubmit={handleNewsletter}>
              <input
                type="email"
                placeholder="Adresse email"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit">{t.signup}</button>
            </form>
            <div className="desc"><p>{t.desc}</p></div>

            <div className="social-media">
              <div className="txt">Follow us on:</div>
              <div className="social-icons">
                <a aria-label="Visit our Facebook"
                  href={`https://facebook.com/` + NEXT_PUBLIC_FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer">
                  <span className="icon"><i className="icon-facebook-light"></i></span>
                </a>

                <a aria-label="Visit our Instagram"
                  href={`https://instagram.com/` + NEXT_PUBLIC_INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer">
                  <span className="icon"><i className="icon-instagram-light"></i></span>
                </a>

                <a aria-label="Visit our Youtube"
                  href={`https://youtube.com/` + NEXT_PUBLIC_YOUTUBE}
                  target="_blank"
                  rel="noopener noreferrer">
                  <span className="icon"><i className="icon-youtube-light"></i></span>
                </a>


                <a aria-label="Visit our X.com"
                  href={`https://x.com/` + NEXT_PUBLIC_X}
                  target="_blank"
                  rel="noopener noreferrer">
                  <span className="icon"><i className="icon-xcom-light"></i></span>
                </a>

              </div>

            </div>
          </div>

          {/* Shop */}
          <div className="footer-col">
            <h2 className="title-col">{t.shop}</h2>
            <ul>
              {t.itemsShop.map((item, i) => (
                <li key={i}><Link href={item.link}>{item.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="footer-col">
            <h2 className="title-col">{t.term}</h2>
            <ul>
              {t.termItems.map((item, i) => (
                <li key={i}><Link href={item.link}>{item.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* About & Contact */}
          <div className="footer-col">
            <h2 className="title-col">{t.about}</h2>
            <ul>
              {t.aboutItems.map((item, i) => (
                <li key={i}><Link href={item.link}>{item.name}</Link></li>
              ))}
            </ul>
            <span className="space"></span>
            <h2 className="title-col">{t.contact}</h2>
            <ul>
              {t.contactItems.map((item, i) => (
                <li key={i}>{item.label}: {item.value}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="copyright">
        <p>{t.footer}</p>
      </div>
    </footer>
  );
}

export default Footer;
