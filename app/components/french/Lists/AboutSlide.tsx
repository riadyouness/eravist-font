"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { A11y, Autoplay, Navigation, Pagination, Scrollbar } from 'swiper/modules';
import Image from "next/image";

export default function AboutSlide() {
  return (
    <section className="about-section fr">
      <Swiper
        slidesPerView={1}
        modules={[Pagination, Scrollbar, A11y]}
        spaceBetween={0}
        pagination={{ clickable: true }}
      >
        <SwiperSlide>
          <div className="article">
            <div className="image">
              <Image
                src="/banner-1.webp"
                loading="eager"
                fetchPriority="high"
                width="1920"
                height="500"
                alt="Notre collection de sacs à dos"
                className="img"
              />
            </div>

            <div className="content">
              <div className="container">
                <div className="meta">
                  <h2 className="title">Trois Ans de Savoir-Faire</h2>
                  <div className="desc">
                    <p>Depuis l'ouverture de notre boutique en ligne il y a trois ans, Eravist se concentre sur une seule promesse : créer des équipements du quotidien au design authentique, avec des matériaux durables et des détails qui simplifient la vie. Chaque pièce reflète les leçons et les progrès de notre parcours.</p>
                  </div>
                  <div className="actions fr">
                    <Link className="link" href="/fr/about">
                      À Propos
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
              <Image
                src="/banner-2.webp"
                loading="eager"
                fetchPriority="high"
                width="1920"
                height="500"
                alt="Notre collection de sacs à dos"
                className="img"
              />
            </div>

            <div className="content">
              <div className="container">
                <div className="meta">
                  <h2 className="title">Comment Tout a Commencé</h2>
                  <div className="desc">
                    <p>Eravist a débuté modestement avec une idée simple : concevoir des produits que les gens aiment réellement utiliser. Au cours des trois dernières années, notre communauté a façonné notre direction, inspirant de nouveaux designs, un meilleur confort et des fonctionnalités intelligentes adaptées à la vie réelle.</p>
                  </div>
                  <div className="actions fr">
                    <Link className="link" href="/fr/about#history">
                      Toute l'Histoire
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