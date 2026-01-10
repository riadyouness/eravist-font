"use client";
import Image from "next/image";
import "./brands.css";

const brandsData = [
  { name: "Nike", src: "/brands/nike.svg", blobPath: "M35,-50.2C44.7,-43.3,51.5,-31.2,54.7,-18.4C57.9,-5.6,57.5,7.9,53,20.4C48.5,32.9,39.9,44.4,28.7,51.4" },
  { name: "Adidas", src: "/brands/adidas.svg", blobPath: "M31.5,-45.4C40.1,-38.5,46.1,-27.2,49.5,-15C52.9,-2.8,53.7,10.3,49,21.5C44.3,32.7,34.1,42,22,48.2" },
  { name: "Wilson", src: "/brands/wilson.svg", blobPath: "M38.5,-52.4C48.1,-45.1,53.3,-30.7,55.2,-16.5C57.1,-2.2,55.7,11.9,50,23.5C44.3,35.1,34.3,44.2,22.5,49" },
  { name: "The North Face", src: "/brands/the-north-face.svg", blobPath: "M32.1,-43.2C41.9,-36.1,49.8,-24.5,52.9,-10.8C56,2.9,54.3,18.7,46.7,30.8" },
  { name: "Patagonia", src: "/brands/patagonia.svg", blobPath: "M38,-24.4C45.4,-9.1,45,8.4,37.4,27.1C29.8,45.8,14.9,65.8,-3.8,68C-22.5,70.2,-45.1,54.6,-52.5,36C-59.8,17.5,-52.1,-4,-40.8,-21.6C-29.5,-39.1,-14.8,-52.6,0.3,-52.7C15.3,-52.8,30.6,-39.7,38,-24.4Z" },
];
export default function BrandsSection() {
  return (
        <section className="brands-section">
      <div className="brands-slider">
        {brandsData.map((brand) => (
          <div className="brand-item" key={brand.name}>
            <svg className="brand-blob" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#aaa4" d="M38,-24.4C45.4,-9.1,45,8.4,37.4,27.1C29.8,45.8,14.9,65.8,-3.8,68C-22.5,70.2,-45.1,54.6,-52.5,36C-59.8,17.5,-52.1,-4,-40.8,-21.6C-29.5,-39.1,-14.8,-52.6,0.3,-52.7C15.3,-52.8,30.6,-39.7,38,-24.4Z" transform="translate(100 100)" />
            </svg>

            <Image
              src={brand.src}
              alt={brand.name}
              width={120}
              height={80}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>


  );
}
