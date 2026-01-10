'use client'


import dynamic from "next/dynamic";
import Footer from "@/app/components/arabic/Footer/Footer";
import BrandsSection from "@/app/components/Brands/Brands";
import Track from "@/app/components/arabic/Track/Track";

const CollectionList = dynamic(
  () => import("@/app/components/arabic/Lists/CollectionList"),
  { ssr: false }
);

const ProductList = dynamic(
  () => import("@/app/components/arabic/Lists/ProductList"),
  { ssr: false }
);

const BlogList = dynamic(
  () => import("@/app/components/arabic/BlogList/BlogList"),
  { ssr: false }
);

const AboutSlide = dynamic(
  () => import("@/app/components/arabic/Lists/AboutSlide"),
  { ssr: false }
);

const Services = dynamic(
  () => import("@/app/components/arabic/Lists/Services"),
  { ssr: false }
);

/* =======================
   Page
======================= */

const HomeClient = () => {


  return (
    <>
    
      
      {/* =======================
          Below the fold (Lazy)
      ======================= */}

      <BrandsSection />

      <section id="collection">
        <CollectionList />
      </section>

      <Track/>

      <ProductList title="New Arrivals" />

      <AboutSlide />

      <BlogList />

      <ProductList title="Best Sellers" />

      <Services />

      <Footer />
    </>
  );
};

export default HomeClient;
