'use client'
import { ReactNode, useEffect } from "react";
import { CartProvider } from "./CartContext";
import { usePathname } from "next/navigation";

function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    console.log('hash: ' + hash);

    if (hash) {
      const id = hash.replace('#', '');
      const section = document.getElementById(id);

      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
        return;
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      console.log('no hash');
    }

    if (pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, [pathname]); // تم إصلاح الأقواس هنا

  return null;
}

export default function LayoutContent({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <ScrollToTop />
      {children}
    </CartProvider>
  );
}