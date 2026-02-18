"use client";

import "./product.css";
import Image from "next/image";
import { CartContext } from "@/app/CartContext";
import { useContext, useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import parse from "html-react-parser";

const ProductSimilar = dynamic(() => import("@/app/components/french/Lists/ProductSimilar"), {
  loading: () => <div className="loading-shimmer">Chargement...</div>
});
const ProductZoom = dynamic(() => import("./ProductZoom").then(mod => mod.ProductZoom), { ssr: false });

import { RatingStars } from "./RatingStars";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  content: string;
  stock: number;
  sold: number;
  color: string;
  size: number;
  category: string;
  image: string;
  discount: number;
  image_1: string;
  image_2: string;
  image_3: string;
  image_4: string;
  material?: string;
  fit?: string;
  dimension?: string;
  video?: string;
}

interface Review {
  created_date: string;
  id: number;
  slug: string;
  stars: number;
  username: string;
  phone: string;
  review_text: string;
  review_date: string;
  firstLetter: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
  language: string;
  created_at: string;
}

export default function ProductClient({ product, reviews, faqs, similars }: any) {
  const API_URL: string = process.env.NEXT_PUBLIC_API_URL || "";
  const url = process.env.NEXT_PUBLIC_BASE_URL + '/fr/product/' + product.slug;
  const [load, setLoad] = useState(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [openFaqID, setOpenFaqID] = useState(0);
  const [displayZoom, setDisplayZoom] = useState(false);
  const [reviewsFR, setReviewsFR] = useState([])

  const images: string[] = [
    product.image,
    product.image_1,
    product.image_2,
    product.image_3,
    product.image_4,
  ]
    .filter((img): img is string => Boolean(img && img.trim()))
    .map(img => API_URL + img);

  const getDiscountedPrice = (price: number, discount: number) => {
    if (!discount || discount <= 0) return price;
    return price - (price * discount) / 100;
  };

  const toggleFAQ = (id: number) => {
    setOpenFaqID(openFaqID === id ? 0 : id);
  };

  useEffect(() => {
    setAverageRating(
      reviews.reduce((acc: any, r: Review) => acc + r.stars, 0) /
      (reviews.length || 1)
    );
    const Reviews_FR = reviews.sort((a: any, b: any) => {
      const isFrench = (text: any) => /[éàèùâêîôûç]/i.test(text || "");
      const aAr = isFrench(a.review_text);
      const bAr = isFrench(b.review_text);
      return aAr === bAr ? 0 : aAr ? -1 : 1;
    })

    setReviewsFR(Reviews_FR)
  }, [reviews, product.image]);


  const [isMobile, setIsMobile] = useState(false);
  const checkMobile = () => {
    setIsMobile(window.innerWidth > 768);
  };

  useEffect(() => {


    checkMobile();
    const actionBottom = document.getElementById('action-bottom')
    const hideAction = document.getElementById('hide-action')

    const onScroll = () => {
      if (!actionBottom || !hideAction) return

      const hideOffset = hideAction.offsetTop
      const scrollPosition = window.scrollY + window.innerHeight

      if (scrollPosition >= hideOffset) {
        actionBottom.classList.add('hide')
      } else {
        actionBottom.classList.remove('hide')
      }
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cart = useContext(CartContext);
  const router = useRouter();

  if (!cart) return null;

  const parsedDescription = useMemo(() => {
    if (typeof product.content_fr === "string") return parse(product.content_fr);
    return null;
  }, [product.content_fr]);

  const orderNow = (id: number ,name_fr:string, price:number) => {
    cart.addToCartlist(id, name_fr, price)

    router.push("/fr/checkout");
  }

  return (
    <div className="product-page">
      <div className="container">
        <main className="product-items" role="main">
          {/* ---------- MEDIA COLUMN ---------- */}
          <div className="product-media" >
            <span className="zoom-icon" onClick={() => setDisplayZoom(true)}>
              <i className="icon-zoom"></i>
            </span>
            {isMobile &&
              <div className="album">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className={i === activeIndex ? "album-img active" : "album-img"}
                    onClick={() => setActiveIndex(i)}
                  >
                    <Image
                      src={img}
                      width={100}
                      height={100}
                      loading="lazy"
                      alt={`${product.name_fr} ${product.color_fr} ${product.size} miniature ${i + 1}`}
                    />
                  </div>
                ))}
              </div>
            }


            <div className="thumb">
             
              <Image
                src={images[activeIndex]}
                alt={product.name}
                fill
                priority
                fetchPriority="high"
                decoding="async"
                sizes="(max-width: 768px) 90vw, 400px"
              />
              
              <div className="spagi">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className={i === activeIndex ? "bx active" : "bx"}
                    onClick={() => setActiveIndex(i)}
                  ></div>
                ))}
              </div>

            </div>

          </div>

          {/* ---------- PRODUCT DATA ---------- */}
          <div className="product-data">
            <div className="share-btns">
              <a aria-label="Partager sur Facebook"
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer" className="share-btn share-btn-f"><i className="icon-facebook"></i></a>
              <a aria-label="Suivez-nous sur Instagram"
                href={`https://instagram.com/eravist/`}
                target="_blank"
                rel="noopener noreferrer"
                className="share-btn share-btn"><i className="icon-instagram"></i></a>
              <a aria-label="Partager sur Linkedin"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer" className="share-btn share-btn-in"><i className="icon-linkedin"></i></a>
            </div>
            <div className="product-heading">
              <div className="product-category">{product.category}</div>
              <h1 className="product-title">{product.name_fr}</h1>
              <div className="product-stars">
                <RatingStars average={averageRating} count={reviews.length} />

              </div>

              <div className="product-price">
                <span className="price">
                  {getDiscountedPrice(product.price, product.discount).toFixed(2)}
                  <small> MAD</small>
                </span>
                <span className="old-price">
                  <span className="discount">économisez {product.discount}%</span> au lieu de
                  <span className="old"> {product.price} MAD</span>
                </span>
              </div>

              <div className="trust-info">
                <div className="line">
                  <span> <i className="icon-true"></i> Certifications Vérifiées</span>
                  <span> <i className="icon-true"></i> Paiement à la Livraison</span>
                  <span> <i className="icon-true"></i> Livraison Rapide</span>
                </div>
              </div>
            </div>

            {/* ---------- INFO ---------- */}
            <div className="box-card product-info">
              <h2 className="box-title">Détails du Produit</h2>
              <div className="box-content">
                <ul className="list">
                  <li>
                    <i className="icon-true"></i> Couleur : {product.color_fr}
                  </li>

                  {product.size > 0 && (
                    <li>
                      <i className="icon-true"></i> Capacité : {product.size} L
                    </li>
                  )}

                  {product.material_fr &&
                    <li>
                      <i className="icon-true"></i> Matière : {product.material_fr}
                    </li>
                  }
                  {product.fit &&
                    <li>
                      <i className="icon-true"></i> Compartiment PC : Jusqu'à {product.fit}"
                    </li>
                  }
                  {product.dimension &&
                    <li>
                      <i className="icon-true"></i> Dimensions : {product.dimension} cm
                    </li>
                  }
                </ul>
              </div>
            </div>

            {/* ---------- ACTIONS ---------- */}
            <div className="actions-bottom" id="action-bottom">
              <div className="actions-1"></div>
              <div className="actions-2">
                <div className="actions">
                  {product.stock > product.sold ?
                    <button
                      className="btn btn-buy"
                      onClick={() => orderNow(product.id, product.name_fr, product.price)}

                    >
                      Commander Maintenant
                    </button>
                    : <div className="btn btn-stock" >Rupture de stock</div>
                  }

                  {product.stock > product.sold ?
                    <button
                      className="btn btn-cart"
                      aria-label="Ajouter au panier"
                      onClick={() => cart.addToCartlist(product.id, product.name_fr, product.price)}

                    >
                      <span className="cart-txt">ajouter au panier</span>
                      <i className="icon-shopping"></i>
                    </button>
                    : ''
                  }

                  <button
                    className="btn btn-wish"
                    aria-label="Ajouter à la liste de souhaits"
                    onClick={() => cart.addToWishlist(product.id)}
                  >
                    <i className="icon-dark-heart"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* ---------- DESCRIPTION ---------- */}
            {parsedDescription && (
              <div className="box-card">
                <h2 className="box-title">Description</h2>
                <div className="box-content">
                  <div className="product-description">{parsedDescription}</div>
                </div>
              </div>
            )}

            {/* ---------- FAQ ---------- */}
            {faqs.length > 0 && (
              <div className="box-card faqs">
                <h2 className="box-title">Questions Fréquentes</h2>
                <div className="faq-content">
                  {faqs
                    .map((faq: FAQ) => (
                      <div
                        key={faq.id}
                        className={faq.id === openFaqID ? "faq-box active" : "faq-box"}
                      >
                        <div className="question" onClick={() => toggleFAQ(faq.id)}>
                          <h3 className="title">{faq.question}</h3>
                          <div className="icon">
                            <i className="icon-dark-chevron"></i>
                          </div>
                        </div>
                        <p className={faq.id === openFaqID ? "answer active" : "answer"}>
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* ---------- REVIEWS ---------- */}
            {reviews.length > 0 && (
              <div className="box-card reviews" id="reviews">
                <h2 className="box-title">
                  Avis clients <span>({reviews.length})</span>
                </h2>
                <div className="reviews-content">
                  {reviewsFR.map((r: Review) => (
                    <div key={r.id} className="review-box">
                      <div className="user-side">
                        <div className="avatar">
                          <div className={"avatar-circle " + r.username.charAt(0).toUpperCase()}>
                            {r.username.charAt(0).toUpperCase()}
                          </div>
                        </div>
                        <div className="user-meta">
                          <div className="username">{r.username}</div>
                          <div className="stars">
                            {Array.from({ length: 5 }, (_, j) => (
                              <span key={j} className={j < r.stars ? "filled" : ""}>
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="review-txt">
                        <div className="text">{r.review_text}</div>
                        <div className="date-reviews">{r.created_date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ---------- SIMILAR PRODUCTS ---------- */}
            {similars && similars.length > 0 && (
              <div className="box-card">
                <h2 className="box-title">Vous aimerez aussi</h2>
                <ProductSimilar products={similars} />
              </div>
            )}

          </div>
        </main>
      </div >

      <div id="hide-action"></div>

      {
        product.video && (
          <div className="box-video"
            style={{ position: 'relative', backgroundColor: '#000', cursor: 'pointer' }}
            onClick={() => setLoad(true)}
          >
            {!load && (
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '60px',
                  color: '#fff',
                  background: 'rgba(0,0,0,.4)'
                }}
              >
                ▶
              </span>
            )}

            {load && (
              <iframe
                src={`${product.video}?mute=1&playsinline=1&rel=0`}
                title={product.name_fr}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0
                }}
              />
            )}
          </div>
        )
      }

      {
        displayZoom && (
          <div className="zoom-modal" >
            <button className="btn-close" onClick={() => setDisplayZoom(false)}>
              <i className="icon-dark-plus"></i>
            </button>
            <ProductZoom src={images[activeIndex]} />
          </div>
        )
      }
    </div >
  );
}