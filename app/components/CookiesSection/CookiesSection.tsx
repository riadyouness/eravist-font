"use client";
import './cookies-section.css';
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";
import Link from "next/link"; // استخدام Link لتحسين الأداء في Next.js

export default function CookiesSection() {
  const pathname = usePathname();
  const [lang, setLang] = useState("en");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const pathLang = pathname.split("/")[1];
    if (["en", "fr", "ar"].includes(pathLang)) {
      setLang(pathLang);
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const myCookie = Cookies.get("lang_consent");
      const scrollPosition = window.scrollY;

      if (!myCookie  && scrollPosition >= window.innerHeight * 0.5) {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAccept = () => {
    Cookies.set("lang_consent", lang, { expires: 365 });
    setShow(false);
  };


  const messages: Record<string, { desc: string; link: string; action: string }> = {
    en: {
      desc: "We use cookies to ensure you get the best experience on our website. By continuing, you agree to our ",
      link: "Terms & Conditions",
      action: "Accept & Continue",
    },
    fr: {
      desc: "Nous utilisons des cookies pour vous لgarantir la meilleure expérience. En continuant, vous acceptez nos ",
      link: "Termes et Conditions",
      action: "Accepter et Continuer",
    },
    ar: {
      desc: "نحن نستخدم ملفات تعريف الارتباط لنمنحك أفضل تجربة تسوق. باستمرارك في التصفح، فإنك توافق على ",
      link: "الشروط والأحكام",
      action: "قبول ومتابعة",
    },
  };

  const content = messages[lang] || messages.en;

  return (
    <>
      {show && (
        <div className={`cookies-section ${lang === "ar" ? "rtl-layout" : "ltr-layout"}`}>
          <div className="container">
            <div className="cookies-box">

              <div className="cookies-content">
                <p>
                  {content.desc}
                  <Link href={`/${lang}/about/terms-conditions`} className="terms-link">
                    {content.link}
                  </Link>
                </p>
              </div>

              <div className="cookies-actions">
                <button className="accept-button" onClick={handleAccept}>
                  {content.action}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}