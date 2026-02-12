import './contact.css'
import HeaderSlim from '@/app/components/english/Header/HeaderSlim'
import Footer from '@/app/components/english/Footer/Footer'
import WhatsAppButton from '@/app/components/english/Footer/WhatsAppButton';
import Image from 'next/image';
import Services from '@/app/components/english/Lists/Services';
import ContactContent from './contactContent';

export default async function ContactPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const url = BASE_URL + "/en/contact"
    const url_ar = BASE_URL + "/ar/contact"
    const url_fr = BASE_URL + "/fr/contact"

    const contactPageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "name": "Contact Eravist: Get in Touch for Premium Gear & Support",
                "description": "Have questions about our backpacks or accessories? Contact the Eravist team in Morocco for customer support, wholesale, or general inquiries.",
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
                    "availableLanguage": ["English", "French", "Arabic"]
                }
            }
        ]
    };

    return (
        <>
            <title>Contact Eravist: Customer Support & Inquiries</title>
            <meta
                name="description"
                content="Contact Eravist Morocco for support regarding our premium backpacks, hiking gear, and accessories. We are here to help you with your journey."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />
            <link rel="alternate" href={url} hrefLang="x-default" />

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
                                    <h3 className="subtitle">Customer Service & After-Sales Support</h3>
                                    <div className="desc desc-small">
                                        <p className='parag'>
                                            Based in the heart of Morocco, <strong> Eravist </strong>operates with a total focus on quality and authentic local heritage.
                                        </p>
                                        <p className='parag'>
                                            At <strong> Eravist</strong>, our relationship with you doesn't end once you receive your order.
                                            We are committed to supporting you every step of the way to ensure your complete satisfaction.
                                        </p>
                                    </div>
                                </div>


                                <div className="data">
                                    <h3 className="subtitle">Direct Communication Channels</h3>
                                    <div className="field">
                                        <strong>Email:</strong>
                                        <span>{NEXT_PUBLIC_EMAIL}</span>
                                    </div>
                                    <div className="field">
                                        <strong>Phone:</strong>
                                        <span>{NEXT_PUBLIC_PHONE}</span>
                                    </div>
                                    <div className="field">
                                        <strong>Hours:</strong> <span>Monday - Friday: 9:00 AM - 6:00 PM</span>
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