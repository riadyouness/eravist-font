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
    signup: "S'abonner",
    desc: "Inscrivez-vous pour recevoir des e-mails sur nos offres spéciales et nouveaux produits.",
    shop: "BOUTIQUE",
    about: "À Propos",
    term: "Politiques",
    contact: "CONTACTEZ-NOUS",
    footer: `© Tous Droits Réservés | 2022 - ${new Date().getFullYear()} ERAVIST STORES.`,
    itemsShop: [
      { name: "Sacs à Dos Premium", link: "/fr/shop/premium" },
      { name: "Nouveautés", link: "/fr/shop/arrivals" },
      { name: "Meilleures Ventes", link: "/fr/shop/best-sellers" },
      { name: "Promotions", link: "/fr/shop/discounts" },
      { name: "Accessoires", link: "/fr/category/accessories" },
      { name: "Tout Afficher", link: "/fr/shop" },
    ],
    aboutItems: [
      { name: "À propos de nous", link: "/fr/about" },
      { name: "Notre Histoire", link: "/fr/about#history" },
      { name: "Contactez-nous", link: "/fr/contact" },

    ],
    termItems: [
      { name: "Conditions Générales", link: "/fr/about/terms-conditions" },
      { name: "Politique de Confidentialité", link: "/fr/about/privacy-policy" },
      { name: "Politique de Livraison", link: "/fr/about/shipping-policy" },
      { name: "FAQ", link: "/fr/about/FAQ" },
      { name: "Retours & Remboursements", link: "/fr/about/return-policy" },
      { name: "Service Client", link: "/fr/about/customer-support" },
    ],
    contactItems: [
      { label: "Email", value: NEXT_PUBLIC_EMAIL },
      { label: "Téléphone", value: NEXT_PUBLIC_PHONE },
      { label: "Recrutement", value: NEXT_PUBLIC_EMAIL_2},
      { label: "Partenariats", value: NEXT_PUBLIC_EMAIL_3 },
    ]
  }), [NEXT_PUBLIC_EMAIL, NEXT_PUBLIC_EMAIL_2, NEXT_PUBLIC_EMAIL_3, NEXT_PUBLIC_PHONE]);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Email invalide");
    try {
      await fetch(`${API_URL}/api/blacklist/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setEmail("");
      alert("Inscription réussie !");
    } catch {
      alert("Erreur lors de l'inscription");
    }
  };

  return (
    <footer className="footer-main">
      <div className="container">
        <div className="row">
          {/* Newsletter */}
          <div className="footer-col newsletter">
            <h2 className="title-col">{t.newsletter}</h2>
            <form className="newsletter-form fr" onSubmit={handleNewsletter}>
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
              <div className="txt">Suivez-nous sur :</div>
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