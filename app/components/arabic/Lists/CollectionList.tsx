"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { A11y, Pagination, Scrollbar } from "swiper/modules";

interface Collection {
  id: number;
  slug: string;
  name: string;
  name_ar: string;
  image: string;
  product_count: number;
  count: number;
}

export default function CollectionList() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL!;
  const [collections, setCollections] = useState<Collection[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/api/categories/product/ar`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data
          .filter((item: Collection) => item.name !== "All")
          .map((item: Collection) => ({
            id: item.id,
            name: item.name,
            name_ar: item.name_ar,
            slug: item.slug,
            count: item.product_count || 0,
            image: item.image
              ? item.image.replace(/\\/g, "/")
              : null,
          }));

        setCollections(formatted);
        console.log(data)

      });

  }, [API_URL]);

  return (
    <section className="item-list" dir="rtl">
      <div className="container">
        <div className="heading">
          <div className="line">
            <h2 className="title ar">الأقسام</h2>
            <Link href="/ar/shop" className="link ar">
              ذهاب إلى المتجر
            </Link>
          </div>
        </div>

        <div className="content ar">
          <Swiper
            modules={[Pagination, Scrollbar, A11y]}
            pagination={{ clickable: true }}
            breakpoints={{
              1224: { slidesPerView: 4 },
              844: { slidesPerView: 3 },
              494: { slidesPerView: 2 },
              0: { slidesPerView: 1 },
            }}
          >
            {collections.map((c) => (
              <SwiperSlide key={c.id}>
                <article className="collection">
                  <div className="image">
                    <Link href={`/ar/category/${c.slug}`}>
                      <Image
                        src={`${API_URL}${c.image}`}
                        alt={c.name_ar}
                        width={440}
                        height={440}
                        className="img"
                        style={{ width: 'auto', height: '400px' }}
                        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 400px"
                        loading="lazy"
                      />
                    </Link>
                  </div>

                  <Link href={`/ar/category/${c.slug}`}>
                    <div className="badge">
                      <div className="line">
                        <h2 className="title ar">{c.name_ar}</h2>
                        <p className="text-xs">{c.count} منتج</p>
                      </div>
                    </div>
                  </Link>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}