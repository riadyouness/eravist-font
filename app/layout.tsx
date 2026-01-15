import './globals.css';
import './index.css';

import LayoutContent from "./layoutContent";
import { ReactNode } from 'react';
import CookiesSection from './components/english/CookiesSection/CookiesSection';
import { GoogleAnalytics } from '@next/third-parties/google';
import { headers, cookies } from 'next/headers';
import Script from 'next/script';

export default async function RootLayout({ children }: { children: ReactNode }) {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://eravist.vercel.app';
  const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
  const PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;

  // 1. إدارة اللغة والكوكيز
  const cookieStore = await cookies();
  const headerList = await headers();
  let lang = cookieStore.get("lang")?.value || headerList.get('x-lang') || 'en';

  if (!['en', 'ar', 'fr'].includes(lang)) {
    lang = 'en';
  }

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Eravist – Premium Backpacks & Travel Gear",
    "url": BASE_URL,
    "logo": `${BASE_URL}/logo.svg`,
    "sameAs": [
      "https://twitter.com/EravistOfficial",
      "https://www.facebook.com/EravistOfficial",
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": NEXT_PUBLIC_PHONE,
      "contactType": "Customer Support"
    }
  };

  return (
    <html lang={lang} dir={dir}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon-512.png" />
        <link rel="apple-touch-icon" href="/favicon-192.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="google-site-verification" content="UW_Nd39G4YQOw4VI0AAsDvHEBWOfSm-illvobcNCo7Q" />

        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>

      <body>
        <LayoutContent>
          {children}
          <CookiesSection />
        </LayoutContent>

        <GoogleAnalytics gaId="G-HB88NYE7N2" />

        {/* --- إعدادات Facebook Pixel --- */}
        
        {/* 1. تحميل المكتبة الأساسية */}
        <Script
          id="fb-pixel-library"
          src="https://connect.facebook.net/en_US/fbevents.js"
          strategy="afterInteractive"
        />

        {/* 2. كود التفعيل (Initialization) */}
        <Script
          id="fb-pixel-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${PIXEL_ID}');
              fbq('track', 'PageView');
            `,
          }}
        />

        {/* 3. نسخة احتياطية للمتصفحات التي لا تدعم JS */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
            alt="fb-pixel"
          />
        </noscript>
      </body>
    </html>
  );
}