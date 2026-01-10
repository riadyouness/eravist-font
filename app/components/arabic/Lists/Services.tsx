"use client";

import Image from 'next/image';
import './services.css';

const texts = {
    ar: {
        title: "خدماتنا",
        desc: "نبدأ بتصميم فريد وننتهي بحقائب فاخرة بين يديك",

        c1_title: "شهادات موثقة",
        c1_desc: "مختبرة ومعتمدة من قبل خبراء لتلبية معايير الجودة العالمية.",

        c2_title: "الدفع عند الاستلام",
        c2_desc: "يتيح هذا الخيار في المغرب للزبناء فحص المنتجات قبل الشراء.",

        c3_title: "إرجاع سهل",
        c3_desc: "غيرت رأيك؟ يمكنك إرجاع المنتج في غضون 30 يوماً للاستبدال أو استرداد الرصيد.",

        c4_title: "توصيل سريع",
        c4_desc: "توصيل قياسي. التوصيل الاقتصادي في غضون 1 إلى 8 أيام.",
    }
};

export default function Services() {
    const t = texts.ar;

    return (
        <section className="our-services ar" dir="rtl">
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