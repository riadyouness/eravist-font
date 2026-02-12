import './contact.css'
import HeaderSlim from '@/app/components/french/Header/HeaderSlim' // تأكد من وجود نسخة فرنسية للهيدر
import Footer from '@/app/components/french/Footer/Footer'
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';
import Services from '@/app/components/french/Lists/Services';
import ContactContent from './contactContent'; // ستحتاج لتمرير ترجمات داخل هذا المكون أيضاً

export default async function ContactPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

    const url = BASE_URL + "/fr/contact"
    const url_en = BASE_URL + "/en/contact"
    const url_ar = BASE_URL + "/ar/contact"

    const contactPageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "name": "Contactez Eravist : Support Client et Demandes de Renseignements",
                "description": "Des questions sur nos sacs à dos ou accessoires ? Contactez l'équipe Eravist au Maroc pour le support client, la vente en gros ou des demandes générales.",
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
                    "contactType": "service client",
                    "email": NEXT_PUBLIC_EMAIL,
                    "availableLanguage": ["French", "English", "Arabic"]
                }
            }
        ]
    };

    return (
        <>
            <title>Contactez Eravist : Support Client & Questions</title>
            <meta
                name="description"
                content="Contactez Eravist Maroc pour toute assistance concernant nos sacs à dos premium, matériel de randonnée et accessoires. Nous sommes là pour vous aider."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />
            <link rel="alternate" href={url_en} hrefLang="x-default" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
            />

            <HeaderSlim />

            <section className="contact-section">
                <div className="container">
                    <div className="contact-grid">

                        <ContactContent />

                        <div className="contact-info">
                            <div className="content-info">
                                <div className="contact-heading">
                                    <h3 className="subtitle">Service Client & SAV</h3>
                                    <div className="desc desc-small">
                                        <p className='parag'>
                                            Basé au cœur du Maroc, <strong>Eravist</strong> opère avec un accent sur la qualité et le patrimoine local. Chez Eravist, notre relation avec vous ne s’arrête pas à la réception de votre commande. Nous nous engageons à vous accompagner à chaque étape pour garantir votre entière satisfaction.                                        </p>
                                    </div>
                                </div>

                                <div className="data">
                                    <h3 className="subtitle">Canaux de Communication Directe</h3>
                                    <div className="field">
                                        <strong>E-mail :</strong>
                                        <span>{NEXT_PUBLIC_EMAIL}</span>
                                    </div>
                                    <div className="field">
                                        <strong>Téléphone :</strong>
                                        <span>{NEXT_PUBLIC_PHONE}</span>
                                    </div>
                                    <div className="field">
                                        <strong>Horaires :</strong>
                                        <span>Lundi - Vendredi : 09h00 - 18h00</span>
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
        </>
    )
}