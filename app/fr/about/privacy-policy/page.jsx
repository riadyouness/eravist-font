import './../about.css';

// Importation des composants version française
import HeaderSlim from '@/app/components/french/Header/HeaderSlim'
import Footer from '@/app/components/french/Footer/Footer'
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';

export default async function PrivacyPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.eravist.com";
    const url_fr = BASE_URL + "/en/about/privacy-policy"
    const url_ar = BASE_URL + "/ar/about/privacy-policy"
    const url_en = BASE_URL + "/fr/about/privacy-policy"
    const privacySchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Politique de Confidentialité Eravist - Protection de vos données",
        "description": "Consultez la politique de confidentialité d'Eravist pour comprendre comment nous collectons, utilisons et protégeons vos informations personnelles.",
        "url": url_fr,
        "about": {
            "@type": "AboutPage",
            "name": "Politique de Confidentialité"
        }
    };

    return (
        <>
            <title>Politique de Confidentialité Eravist | Protection et Sécurité des Données</title>
            <meta
                name="description"
                content="Lisez la politique de confidentialité d'Eravist pour comprendre exactement comment nous collectons, utilisons et protégeons vos données personnelles en toute sécurité."
            />
       
            <link rel="canonical" href={url_fr} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
            />

            <HeaderSlim />

            <section className="abt-section">
                <div className="container">
                    <div className="service">
                        <h1 className="privacy-title">Politique de Confidentialité Eravist : Protection de vos données personnelles</h1>
                        <p className="para">Chez <strong>Eravist</strong>, la protection de votre vie privée et de vos informations personnelles est une priorité absolue. Cette Politique de Confidentialité explique en détail comment nous collectons, utilisons et protégeons vos données lorsque vous interagissez avec notre site web, créez un compte, effectuez des achats ou vous abonnez à nos newsletters. En utilisant nos services, vous consentez aux pratiques décrites dans cette politique.</p>
                        <p className="para">Nous nous engageons à la transparence et vous encourageons à consulter régulièrement cette page. Des modifications peuvent être apportées périodiquement, et votre utilisation continue de notre site constitue une acceptation de ces changements.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">1. Introduction</h2>
                        <p className="para">Eravist exploite le site {BASE_URL}, proposant des sacs à dos haut de gamme et des accessoires de qualité. Nous respectons votre vie privée et nous nous engageons à protéger les informations que vous nous confiez.</p>
                        <p className="para">Cette politique définit les types d'informations collectées et les mesures de sécurité que nous mettons en œuvre. Notre objectif est de vous offrir une expérience d'achat sûre et sereine.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">2. Collecte des Données</h2>

                        <h3 className="privacy-smtitle">2.1 Informations personnelles collectées</h3>
                        <p className="para">Nous collectons des informations directement auprès de vous lorsque vous :</p>
                        <ul className="ul">
                            <li>Créez un compte ou vous connectez</li>
                            <li>Passez une commande ou demandez un produit</li>
                            <li>Vous abonnez à notre newsletter ou e-mails promotionnels</li>
                            <li>Utilisez notre formulaire de contact ou le support client</li>
                        </ul>
                        <p className="para">Les types de données collectées incluent :</p>
                        <ul className="ul">
                            <li>Nom complet, adresse e-mail et numéro de téléphone</li>
                            <li>Adresses de livraison et de facturation</li>
                            <li>Identifiants de compte et mots de passe cryptés</li>
                            <li>Préférences marketing et d'abonnement</li>
                        </ul>
                    </div>

                    <div className="service">
                        <h3 className="privacy-smtitle">2.2 Collecte automatique (Cookies et Suivi)</h3>
                        <p className="para">Nous collectons automatiquement certaines données lors de votre visite pour améliorer votre expérience :</p>
                        <ul className="ul">
                            <li>Adresse IP et informations sur l'appareil</li>
                            <li>Type de navigateur et version</li>
                            <li>Système d'exploitation et résolution d'écran</li>
                            <li>Pages visitées, temps passé et parcours de navigation</li>
                        </ul>
                        <p className="para">Ces données sont collectées via des cookies et des technologies similaires. Vous pouvez gérer vos préférences de cookies via les réglages de votre navigateur.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">3. Utilisation des Données et Partage</h2>
                        <p className="para">Nous utilisons vos données pour les finalités suivantes :</p>
                        <ul className="ul">
                            <li>Traitement des commandes, gestion des livraisons et support client</li>
                            <li>Gestion et maintenance de votre compte utilisateur</li>
                            <li>Envoi de newsletters, promotions et mises à jour importantes</li>
                            <li>Amélioration des performances du site et personnalisation de l'expérience</li>
                            <li>Prévention de la fraude et maintien de la sécurité du site</li>
                        </ul>
                        <p className="para">Nous ne vendons pas vos données personnelles à des tiers. Nous partageons vos informations uniquement avec des prestataires de confiance indispensables (paiements, logistique, services e-mail).</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">4. Cookies et Technologies de Suivi</h2>
                        <p className="para">Notre site utilise des cookies pour mémoriser vos préférences et analyser le trafic. Vous trouverez différents types de cookies :</p>
                        <ul className="ul">
                            <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site.</li>
                            <li><strong>Cookies de performance :</strong> Pour analyser l'utilisation et améliorer nos services.</li>
                            <li><strong>Cookies fonctionnels :</strong> Pour mémoriser vos paramètres personnalisés.</li>
                        </ul>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">5. Période de Conservation des Données</h2>
                        <p className="para">Nous conservons vos informations uniquement le temps nécessaire à nos opérations commerciales, à nos obligations légales ou à nos intérêts légitimes. Lorsque ces données ne sont plus requises, nous les supprimons ou les anonymisons de manière sécurisée.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">6. Mesures de Sécurité</h2>
                        <p className="para">Nous mettons en œuvre des mesures techniques et administratives rigoureuses (cryptage SSL, serveurs sécurisés) pour protéger vos données contre tout accès non autorisé, perte ou altération.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">7. Vos Droits sur vos Données</h2>
                        <p className="para">Selon votre juridiction, vous disposez de droits concernant vos données personnelles :</p>
                        <ul className="ul">
                            <li>Droit d'accès et d'obtention d'une copie de vos données</li>
                            <li>Droit de rectification des informations inexactes</li>
                            <li>Droit à l'effacement (droit à l'oubli)</li>
                            <li>Droit d'opposition aux communications marketing</li>
                        </ul>
                        <p className="para">Pour exercer ces droits, contactez-nous via notre support client.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">8. Services Tiers</h2>
                        <p className="para">Nous utilisons des services tiers (analytique, processeurs de paiement). Ces fournisseurs ont leurs propres politiques de confidentialité que nous vous invitons à consulter.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">9. Contact pour la Confidentialité</h2>
                        <p className="para">Pour toute question concernant cette politique ou vos données personnelles, vous pouvez nous contacter à :</p>
                        <p className="para"><strong>Email :</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para">Nous répondrons dans les plus brefs délais à toute demande concernant votre vie privée.</p>
                    </div>
                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </>
    );
}