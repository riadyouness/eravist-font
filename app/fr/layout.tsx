import './../globals.css';
import './../index.css';

import LayoutContent from "@/app/components/layoutContent";
import { ReactNode } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';
import FacebookPixel from '@/app/components/FacebookPixel';
export default async function RootLayout({ children }: { children: ReactNode }) {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://eravist.vercel.app';
  const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
  const GOOGLE_ANALYTIC_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTIC_ID + '';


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
    <html lang='fr' dir='ltr'>
      
      <head>
        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <link rel="icon" href="/favicon.ico" type="image/x-icon"></link>
        <link rel="apple-touch-icon" href="/logo192.png"></link>
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#000" />
        <meta name="google-site-verification" content="UW_Nd39G4YQOw4VI0AAsDvHEBWOfSm-illvobcNCo7Q" />
      </head>



      <body>
        <LayoutContent>
          {children}
        </LayoutContent>

        <GoogleAnalytics gaId={GOOGLE_ANALYTIC_ID} />
        <FacebookPixel />

      </body>
    </html>
  );
}