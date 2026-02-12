import './contact.css'
import HeaderSlim from '@/app/components/arabic/Header/HeaderSlim' // تأكد من استيراد نسخة الهيدر العربي
import Footer from '@/app/components/arabic/Footer/Footer'
import WhatsAppButton from '@/app/components/arabic/Footer/WhatsAppButton';
import Services from '@/app/components/arabic/Lists/Services';
import ContactContent from './contactContent';

export default async function ContactPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    
    const url = BASE_URL + "/ar/contact"
    const url_en = BASE_URL + "/en/contact"
    const url_fr = BASE_URL + "/fr/contact"

    const contactPageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "name": "اتصل بنا - إيرفيست: دعم العملاء والاستفسارات",
                "description": "هل لديك أسئلة حول حقائب الظهر أو الإكسسوارات؟ اتصل بفريق إيرفيست في المغرب للحصول على دعم العملاء أو استفسارات الجملة.",
                "url": url,
                "lastReviewed": "2026-01-29"
            },
            {
                "@type": "Organization",
                "name": "Eravist",
                "url": BASE_URL,
                "logo": BASE_URL + "/logo.svg",
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": NEXT_PUBLIC_PHONE,
                    "contactType": "customer service",
                    "email": NEXT_PUBLIC_EMAIL,
                    "availableLanguage": ["Arabic", "French", "English"]
                }
            }
        ]
    };

    return (
        <div dir="rtl"> {/* إضافة اتجاه النص من اليمين لليسار */}
            <title>اتصل بنا - إيرفيست: دعم العملاء والاستفسارات</title>
            <meta
                name="description"
                content="اتصل بـ إيرفيست المغرب للحصول على الدعم بخصوص حقائبنا الفاخرة ومعدات التنزه. نحن هنا لمساعدتك في رحلتك."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url} hrefLang="ar" />
            <link rel="alternate" href={url_en} hrefLang="x-default" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
            />

            <HeaderSlim />

            <section className="contact-ar">
                <div className="container">
                    <div className="contact-grid">
                        
                        <ContactContent  />

                        <div className="contact-info">
                            <div className="content-info">
                                <div className="contact-heading">
                                    <h3 className="subtitle">خدمة العملاء وما بعد البيع </h3>
                                    <div className="desc desc-small">
                                        <p className='parag'>
                                            يقع مقرنا في قلب المغرب، ونعمل في إيرفيست بتركيز تام على الجودة والتراث المحلي الأصيل.
                                            في <strong>إرافست </strong> علاقتنا بك لا تنتهي بمجرد استلام الطلب. نحن نلتزم بمرافقتك في كل خطوة لضمان رضاك التام.
                                        </p>
                                    </div>
                                </div>

                                <div className="data">
                                    <h3 className="subtitle">قنوات التواصل المباشر</h3>
                                    <div className="field">
                                        <strong>البريد الإلكتروني:</strong>
                                        <span>{NEXT_PUBLIC_EMAIL}</span>
                                    </div>
                                    <div className="field">
                                        <strong>الهاتف:</strong>
                                        <span className='ltr'> {NEXT_PUBLIC_PHONE} </span>
                                    </div>
                                    <div className="field">
                                        <strong>أوقات العمل:</strong> 
                                        <span>الإثنين - الجمعة: 09:00 صباحاً - 06:00 مساءً</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <WhatsAppButton />
            </section>

            <Services />
            <Footer />
        </div>
    )
}