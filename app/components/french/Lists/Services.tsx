"use client";

import Image from 'next/image';
import './services.css';

const texts = {
    fr: {
        title: "Nos Services",
        desc: "Tout commence par un design unique pour finir avec des sacs de luxe entre vos mains",

        c1_title: "Certifications Vérifiées",
        c1_desc: "Expertement testés et certifiés pour répondre aux normes de qualité mondiales.",

        c2_title: "Paiement à la Livraison",
        c2_desc: "Cette option au Maroc permet aux clients d'inspecter les articles avant l'achat.",

        c3_title: "Retours Faciles",
        c3_desc: "Changement d'avis ? Retournez votre article sous 30 jours pour un échange ou un avoir.",

        c4_title: "Livraison Rapide",
        c4_desc: "Livraison Standard. Livraison économique entre 1 et 8 jours.",
    }
};

export default function Services() {
    const t = texts.fr;

    return (
        <section className="our-services">
            <div className="container">
                <h2 className="title">{t.title}</h2>
                <div className="desc">
                    <p>{t.desc}</p>
                    <br />
                </div>

                <div className="features-items">
                    {[
                        { img: '/best.png', title: t.c1_title, desc: t.c1_desc },
                        { img: '/cash.png', title: t.c2_title, desc: t.c2_desc },
                        { img: '/return.png', title: t.c3_title, desc: t.c3_desc },
                        { img: '/delivery.png', title: t.c4_title, desc: t.c4_desc },
                    ].map((item, i) => (
                        <div key={i} className="feature-box">
                            <div className="feature-icon">
                                <Image width={100} height={100} src={item.img} alt={item.title} />
                            </div>
                            <h3 className="subtitle">{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}