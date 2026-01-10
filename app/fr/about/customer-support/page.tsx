import './../about.css'

// Importation des composants version française
import HeaderSlim from '@/app/components/french/Header/HeaderSlim'
import Footer from '@/app/components/french/Footer/Footer'
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';

// ------------------------------------------
// 1. MÉTADONNÉES EN FRANÇAIS
// ------------------------------------------
export const metadata = {
    title: 'À propos d\'Eravist : Notre Mission, nos Valeurs et nos Sacs à Dos Premium',
    description: "Découvrez l'histoire d'Eravist, notre mission et notre engagement envers la qualité. Nous proposons des sacs à dos et accessoires premium conçus pour la vie moderne.",
    alternates: {
        canonical: 'https://www.eravist.com/fr/about/customer-support',
        languages: {
            'en': 'https://www.eravist.com/en/about/customer-support',
            'fr': 'https://www.eravist.com/fr/about/customer-support',
            'ar': 'https://www.eravist.com/ar/about/customer-support',
            'x-default': 'https://www.eravist.com/en/about/customer-support',
        },
    },
};

export default async function CustomerPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_EMAIL_2 = process.env.NEXT_PUBLIC_EMAIL_2;
    const NEXT_PUBLIC_EMAIL_3 = process.env.NEXT_PUBLIC_EMAIL_3;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;

    return (
        <>
            <HeaderSlim />

            <section className="abt-section">
                <div className="container">
                    <div className="service">
                        <h1 className="privacy-title">Eravist : Notre Histoire, notre Mission et notre Engagement Qualité</h1>
                        <p className="para">Bienvenue chez <strong>Eravist</strong> ! Nous sommes passionnés par la création de sacs à dos, d'accessoires et de sacoches premium qui allient style, fonctionnalité et durabilité. Notre mission est de fournir des produits de haute qualité qui facilitent le quotidien et l'organisation de nos clients.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">1. Notre Histoire</h2>
                        <p className="para">L'aventure Eravist a commencé avec une idée simple : concevoir des sacs à dos et des accessoires répondant aux besoins des voyageurs modernes, des étudiants et des professionnels. Au fil des ans, nous sommes devenus une marque de confiance, reconnue pour son innovation et la satisfaction de ses clients. Chaque produit est soigneusement conçu avec une attention particulière aux détails et fabriqué pour durer.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">2. Nos Valeurs</h2>
                        <p className="para">La qualité, l'intégrité et l'innovation sont au cœur de tout ce que nous faisons. Nous croyons en une fabrication responsable et en l'utilisation de matériaux robustes pour garantir que vos équipements vous accompagnent partout, quelles que soient les conditions.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">3. Pourquoi Choisir Eravist ?</h2>
                        <p className="para">Nos produits ne sont pas seulement des accessoires de transport ; ce sont des compagnons de vie. Avec des compartiments intelligents, un design ergonomique et une esthétique moderne, Eravist redéfinit la manière dont vous transportez vos essentiels.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">4. Contactez-nous</h2>
                        <p className="para">Nous adorons échanger avec nos clients ! Que vous ayez une question, un commentaire ou une suggestion, n'hésitez pas à nous contacter :</p>
                        <p className="para"></p>
                        <p className="para"><strong>Email 1 :</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>Email 2 :</strong> {NEXT_PUBLIC_EMAIL_2}</p>
                        <p className="para"><strong>Email 3 :</strong> {NEXT_PUBLIC_EMAIL_3}</p>
                        <p className="para"><strong>Téléphone :</strong> {NEXT_PUBLIC_PHONE}</p>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </>
    );
}