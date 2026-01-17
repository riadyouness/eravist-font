'use client'
import { ReactNode, useEffect } from "react";
import { CartProvider } from "./CartContext";
import { usePathname } from "next/navigation";

export default function LayoutContent({ children }: { children: ReactNode }) {
  function ScrollToTop() {
    const pathname = usePathname();
    let hash = window.location.hash;

    useEffect(() => {
      console.log('hash' + hash)

      if (hash) {
        const id = hash.replace('#', '');
        const section = document.getElementById(id);
        
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
          return; 
        }
      }else{
        window.scrollTo({ top: -10, left: 0, behavior: "smooth" });
        console.log('no hash' )

      }

      if (pathname.includes("collection")) {
        const section = document.getElementById("collection");
        section?.scrollIntoView({ behavior: "smooth" });
      } else if (pathname.includes("rating")) {
        const section = document.getElementById("rating");
        section?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: -10, left: 0, behavior: "smooth" });
      }
    }, [pathname,hash]);
    return null;
  }


  return (

    <CartProvider>
      <ScrollToTop />

      {children}
    </CartProvider>

  );
}
