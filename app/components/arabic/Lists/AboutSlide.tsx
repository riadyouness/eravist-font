"use client"; 

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { A11y, Autoplay, Navigation, Pagination, Scrollbar } from 'swiper/modules';

export default function AboutSlide() {
  return (
    <section className="about-section" dir="rtl">
      <Swiper
        slidesPerView={1}
        modules={[Pagination, Scrollbar, A11y]}
        spaceBetween={0}
        pagination={{ clickable: true }}
      >

        
<SwiperSlide>
          <div className="article">
            <div className="image">
              <img
                src="/banner-2.webp"
                loading="eager"
                fetchPriority="high"
                width="1920"
                height="500"
                alt="تشكيلة حقائب الظهر الخاصة بنا"
                className="img"
              />
            </div>

            <div className="content ar">
              <div className="container">
                <div className="meta">
                  <h2 className="title">كيف بدأت القصة</h2>
                  <div className="desc">
                    <p>بدأت إرافست بفكرة بسيطة: بناء منتجات يستمتع الناس حقاً باستخدامها. على مدار السنوات الثلاث الماضية، ساهم عملاؤنا في رسم توجهنا، مما ألهمنا لتقديم تصاميم جديدة، راحة أفضل، وميزات أذكى صُممت للحياة اليومية الواقعية.</p>
                  </div>
                  <div className="actions">
                    <Link className="link" href="/ar/about#history">
                      القصة الكاملة
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="article">
            <div className="image">
              <img
                src="/banner-1.webp"
                loading="eager"
                fetchPriority="high"
                width="1920"
                height="500"
                alt="تشكيلة حقائب الظهر الخاصة بنا"
                className="img"
              />
            </div>

            <div className="content ar">
              <div className="container">
                <div className="meta">
                  <h2 className="title">ثلاث سنوات من الإبداع</h2>
                  <div className="desc">
                    <p>منذ افتتاح متجرنا الإلكتروني قبل ثلاث سنوات، ركزت إرافست على وعد واحد: ابتكار معدات يومية بتصميم صادق، مواد مستدامة، وتفاصيل تجعل الحياة أسهل. تعكس كل قطعة دروس ورحلة تقدمنا.</p>
                  </div>
                  <div className="actions">
                    <Link className="link" href="/ar/about">
                      من نحن
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>
    </section>
  );
}