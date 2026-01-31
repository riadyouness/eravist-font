import './contact.css'
import HeaderSlim from '@/app/components/english/Header/HeaderSlim'
import Footer from '@/app/components/english/Footer/Footer'
import WhatsAppButton from '@/app/components/english/Footer/WhatsAppButton';
import Image from 'next/image';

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


                        <div className="contact-form">
                            <div className="heading">
                                <h1 className="heading-title">Contact Us: We're Here to Help</h1>
                                <p className="para">
                                    At <strong>Eravist</strong>, our relationship with our community is built on trust and communication. Whether you have a question about our craftsmanship, need help with an order, or are interested in a wholesale partnership in the Moroccan market, our team is ready to assist you.
                                </p>
                            </div>
                            <form className="pure-form">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" placeholder="Your Name" required />
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input type="email" placeholder="mail@example.com" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Subject</label>
                                        <input type="text" placeholder="How can we help?" required />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea rows={5} placeholder="Write your message here..."></textarea>
                                </div>
                                <div className="form-button">
                                    <button type="submit" className="submit-btn">Send Message</button>
                                </div>
                            </form>
                        </div>


                        <div className="contact-info">

                            <div className="content-info">

                                <div className="heading">
                                    <div style={{ position: 'relative', marginLeft:'-0rem', width:'40px' , height: '40px' }}>
                                        <Image
                                            src='/logo-light.svg'
                                            alt='Eravist Logo'
                                            fill
                                            style={{ objectFit: 'contain' }}
                                            priority
                                        />
                                       
                                    </div>
                                    <br />
                                        <br />
                                      
                                    <h1 className="heading-title">Our Office</h1>
                                    <p className="para">
                                        Based in the heart of Morocco, Eravist operates with a focus on quality and local heritage.
                                    </p>
                                </div>

                                <div className="data">
                                    <div className="field">
                                        <strong>Email:</strong> <span>{NEXT_PUBLIC_EMAIL}</span>
                                    </div>
                                    <div className="field">
                                        <strong>Phone:</strong> <span>{NEXT_PUBLIC_PHONE}</span>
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

                <div className="copyright-sm">
                    <p>© All Rights Reserved | 2022 - 2025 ERAVIST STORES.</p>
                </div>


            </section>




        </>
    )
}