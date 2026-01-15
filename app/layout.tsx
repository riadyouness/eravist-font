import './globals.css';
import './index.css';

import LayoutContent from "./layoutContent";
import { ReactNode } from 'react';
import CookiesSection from './components/english/CookiesSection/CookiesSection';
import { GoogleAnalytics } from '@next/third-parties/google';
import { headers, cookies } from 'next/headers';
import FacebookPixel from './FacebookPixel'; // استيراد المكون الجديد

export default async function RootLayout({ children }: { children: ReactNode }) {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://eravist.vercel.app';
  const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
  const PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;

  const cookieStore = await cookies();
  const headerList = await headers();
  let lang = cookieStore.get("lang")?.value || headerList.get('x-lang') || 'en';

  if (!['en', 'ar', 'fr'].includes(lang)) { lang = 'en'; }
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
        
        {/* إضافة المكون هنا ليعمل الـ useEffect عند كل تغيير مسار */}
        <FacebookPixel />

        <noscript>
          <img
            height="1" width="1" style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
      </body>
    </html>
  );
}