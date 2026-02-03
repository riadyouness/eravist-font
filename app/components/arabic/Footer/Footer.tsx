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
    newsletter: "النشرة الإخبارية",
    signup: "اشتراك",
    desc: "اشترك لتلقي رسائل بريد إلكتروني حول العروض الخاصة والمنتجات الجديدة.",
    shop: "المتجر الإلكتروني",
    about: "عن إيرافست",
    term: "السياسات",
    contact: "اتصل بنا",
    footer: `© جميع الحقوق محفوظة | 2022 - ${new Date().getFullYear()} متاجر إيرافست.`,
    itemsShop: [
      { name: "حقائب ظهر فاخرة", link: "/ar/shop/premium" },
      { name: "وصل حديثاً", link: "/ar/shop/arrivals" },
      { name: "الأكثر مبيعاً", link: "/ar/shop/best-sellers" },
      { name: "تخفيضات", link: "/ar/shop/discounts" },
      { name: "إكسسوارات", link: "/ar/category/accessories" },
      { name: "تسوق الكل", link: "/ar/shop" },
    ],
    aboutItems: [
      { name: "من نحن", link: "/ar/about" },
      { name: "تاريخنا", link: "/ar/about#history" },
      { name: "اتصل بنا", link: "/ar/contact" },

    ],
    termItems: [
      { name: "الشروط والأحكام", link: "/ar/about/terms-conditions" },
      { name: "سياسة الخصوصية", link: "/ar/about/privacy-policy" },
      { name: "سياسة الشحن", link: "/ar/about/shipping-policy" },
      { name: "الأسئلة الشائعة", link: "/ar/about/FAQ" },
      { name: "سياسة الاستبدال والاسترجاع", link: "/ar/about/return-policy" },
      { name: "دعم العملاء", link: "/ar/about/customer-support" },
    ],
    contactItems: [
      { label: "البريد الإلكتروني", value: NEXT_PUBLIC_EMAIL },
      { label: "الهاتف", value: <span dir='rtl'> {NEXT_PUBLIC_PHONE} </span>},
      { label: "التوظيف (CV)", value: NEXT_PUBLIC_EMAIL_2 },
      { label: "الشراكات", value: NEXT_PUBLIC_EMAIL_2 },
    ]
  }), [NEXT_PUBLIC_EMAIL, NEXT_PUBLIC_EMAIL_2, NEXT_PUBLIC_EMAIL_3, NEXT_PUBLIC_PHONE]);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("البريد الإلكتروني غير صحيح");
    try {
      await fetch(`${API_URL}/api/blacklist/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setEmail("");
      alert("تم الاشتراك بنجاح!");
    } catch {
      alert("حدث خطأ أثناء الاشتراك");
    }
  };

  return (
    <footer className="footer-main ar" dir="rtl"> 
      <div className="container">
        <div className="row">
          {/* Newsletter */}
          <div className="footer-col newsletter">
            <h2 className="title-col">{t.newsletter}</h2>
            <form className="newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit">{t.signup}</button>
            </form>
            <div className="desc"><p>{t.desc}</p></div>
            <div className="social-media">
              <div className="txt-ar">تابعونا على:</div>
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