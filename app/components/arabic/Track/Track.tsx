"use client";
import { useState } from "react";
import "./track.css";
import Link from "next/link";
import Image from "next/image";

export default function Track() {
    const [trackId, setTrackId] = useState("");

    return (
        <section className="track-section ar" dir="rtl">


            <div className="row">
                <div className="banner-1">
                    <Image
                        src="banner-stadium.webp"
                        fill
                        className="object-cover"
                        priority
                        alt="متجرنا الجديد لمعدات السفر وحقائب الظهر"
                    />
                </div>
                <div className="track-content">


                    <div className="item item-img">
                        <div className="heading">
                            <h2 className="logo-box">
                                <Image width={100} height={100} src="/logo.svg" alt="إرافست" />
                                <span>إرافست</span>
                            </h2>
                            <h3 className="title-box">شحن سريع إلى جميع أنحاء المغرب</h3>
                        </div>
                        <div className="box">
                            <p>
                                نحن نقوم بالتوصيل إلى جميع المدن المغربية، بما في ذلك الدار البيضاء، الرباط،
                                مراكش، طنجة، فاس، وغيرها. يتم شحن الطلبات بسرعة ومعالجتها من قبل شركاء توصيل محليين موثوقين.
                            </p>
                            <ul>
                                <li><i className="icon-true"></i> مدة التوصيل: 24–72 ساعة</li>
                                <li><i className="icon-true"></i> الدفع عند الاستلام متوفر</li>
                                <li><i className="icon-true"></i> شحن آمن وموثوق</li>
                            </ul>
                        </div>
                    </div>


                </div>
            </div>

            <div className="row">

                <div className="banner-2">
                    <Image
                        src="banner-store.webp"
                        fill
                        className="object-cover"
                        priority
                        alt="متجرنا الجديد لمعدات السفر وحقائب الظهر"
                    />
                </div>

                <div className="track-content track-content-2">

                    <div className="item">
                        <div className="heading">
                            <h2 className="logo-box"></h2>
                            <h3 className="title-box">تتبع طلبك بكل سهولة</h3>
                        </div>
                        <div className="box">
                            <p>
                                بعد تأكيد طلبك، ستتلقى رقم تتبع خاص بك. يمكنك تتبع حالة شحنتك في أي وقت ومعرفة موعد وصول طلبك بالضبط.
                            </p>
                            <input
                                type="text"
                                placeholder="أدخل رقم التتبع هنا"
                                value={trackId}
                                onChange={(e) => setTrackId(e.target.value)}
                                className="track-input"
                            />
                            <Link
                                href={trackId ? `/ar/checkout/track-order/${trackId}` : "#"}
                                className="track-btn"
                            >
                                تتبع طلبي الآن
                            </Link>
                        </div>
                    </div>

                </div>
            </div>


        </section>
    );
}