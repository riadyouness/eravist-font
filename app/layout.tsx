import './globals.css'
import './index.css'

import LayoutContent from "./layoutContent";
import { ReactNode } from 'react';
import CookiesSection from './components/english/CookiesSection/CookiesSection';
import { GoogleAnalytics } from '@next/third-parties/google'
import Head from 'next/head';

export default function RootLayout({ children }: { children: ReactNode }) {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://eravist.vercel.app';
  const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;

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
    <html lang="en">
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
      </body>
    </html>
  );
}