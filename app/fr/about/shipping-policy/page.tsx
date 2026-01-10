import './../about.css'
import HeaderSlim from '@/app/components/french/Header/HeaderSlim'
import Footer from '@/app/components/french/Footer/Footer'
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';

export default async function ShippingPolicyPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_EMAIL_2 = process.env.NEXT_PUBLIC_EMAIL_2;
    const NEXT_PUBLIC_EMAIL_3 = process.env.NEXT_PUBLIC_EMAIL_3;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.eravist.com";
    const url_fr = BASE_URL + "/en/about/shipping-policy"
    const url_ar = BASE_URL + "/ar/about/shipping-policy"
    const url_en = BASE_URL + "/fr/about/shipping-policy"

    const shippingPolicySchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Politique d'expédition Eravist : Délais de livraison et suivi",
        "description": "Consultez la politique d'expédition officielle d'Eravist : délais de traitement, estimations de livraison standard et express, coûts et douanes.",
        "url": url_fr,
        "mainEntity": {
            "@type": "ShippingPolicy",
            "shippingRate": {
                "@type": "MonetaryAmount",
                "currency": "MAD",
                "value": "Calculé à la caisse"
            },
            "handlingTime": {
                "@type": "QuantitativeValue",
                "minValue": 1,
                "maxValue": 3,
                "unitCode": "DAY",
                "unitText": "jours ouvrables"
            },
            "transitTime": {
                "@type": "QuantitativeValue",
                "minValue": 5,
                "maxValue": 10,
                "unitCode": "DAY",
                "unitText": "jours ouvrables (Livraison Standard)"
            },
            "shippingDestination": {
                "@type": "DefinedRegion",
                "addressCountry": "MA",
            },
            "shippingType": "http://schema.org/Delivery"
        }
    };

    return (
        <>
            <title>Politique d'expédition Eravist | Délais, Suivi et Frais de Livraison</title>
            <meta
                name="description"
                content="Découvrez les détails de la politique d'expédition d'Eravist : traitement des commandes (1-3 jours), délais de livraison standard/express et suivi des colis."
            />
            <link rel="canonical" href={url_fr} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(shippingPolicySchema) }}
            />
            
            <HeaderSlim />

            <section className="abt-section shipping-policy">
                <div className="container">
                    
                    {/* Introduction */}
                    <div className="service">
                        <h1 className="privacy-title">Politique d'expédition Eravist : Détails de livraison et suivi</h1>
                        <p className="para">
                            Chez <strong>Eravist</strong>, nous nous engageons à livrer vos commandes de manière sécurisée, efficace et dans les meilleurs délais. Cette **Politique d'expédition** détaille nos méthodes d'envoi, les délais estimés, les coûts associés et d'autres informations essentielles pour que vous sachiez exactement à quoi vous attendre lors de votre achat.
                        </p>
                    </div>

                    {/* 1. Délai de traitement */}
                    <div className="service">
                        <h2 className="privacy-subtitle">1. Délai de traitement des commandes</h2>
                        <p className="para">
                            Toutes les commandes sont traitées et préparées dans un délai de **1 à 3 jours ouvrables** (hors week-ends et jours fériés) après confirmation de votre paiement. En période de forte affluence ou lors de promotions exceptionnelles, ce délai peut être légèrement prolongé. Vous recevrez un e-mail de confirmation dès que votre colis sera prêt à être expédié.
                        </p>
                    </div>

                    {/* 2. Méthodes et délais */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. Méthodes d'expédition et délais de livraison estimés</h2>
                        <p className="para">Nous proposons plusieurs options d'expédition adaptées à votre localisation. Les délais ci-dessous s'appliquent *après* la période de traitement initiale :</p>
                        <ul className="ul">
                            <li><strong>Livraison Standard :</strong> Généralement livré sous **5 à 10 jours ouvrables**.</li>
                            <li><strong>Livraison Express :</strong> Généralement livré sous **2 à 5 jours ouvrables**.</li>
                            <li><strong>Livraison Internationale :</strong> Les délais varient selon le pays, généralement entre **7 et 21 jours ouvrables** selon les transporteurs locaux et les douanes.</li>
                        </ul>
                        <p className="para">Notez que ces délais sont des estimations fournies par nos transporteurs et ne sont pas garantis. Des retards peuvent survenir en raison des conditions météorologiques ou de contrôles douaniers imprévus.</p>
                    </div>

                    {/* 3. Coûts d'expédition */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. Calcul des frais de port</h2>
                        <p className="para">
                            Les frais de livraison sont calculés automatiquement lors de l'étape de paiement (checkout). Ils dépendent du poids du colis, de ses dimensions, de la destination finale et de la méthode choisie. Nous proposons régulièrement des **promotions de livraison gratuite**, qui s'appliquent automatiquement si votre commande remplit les conditions requises.
                        </p>
                    </div>

                    {/* 4. Suivi de commande */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. Suivi et notifications de livraison</h2>
                        <p className="para">
                            Dès que votre commande quitte nos entrepôts, vous recevrez un e-mail contenant un **numéro de suivi**. Ce lien vous permettra de suivre l'acheminement de votre sac à dos en temps réel sur le site du transporteur. Veuillez prévoir un délai de **24 heures** pour que les informations de suivi soient activées dans le système du prestataire.
                        </p>
                    </div>

                    {/* 5. Exactitude de l'adresse */}
                    <div className="service">
                        <h2 className="privacy-subtitle">5. Responsabilité relative à l'adresse de livraison</h2>
                        <p className="para">
                            Il est de votre responsabilité de vous assurer que votre adresse de livraison est **exacte et complète**. Eravist décline toute responsabilité en cas de retard, de perte de colis ou d'échec de livraison dus à une erreur de saisie de la part du client. Si vous constatez une erreur, contactez-nous immédiatement avant l'expédition du colis.
                        </p>
                    </div>

                    {/* 6. Douanes et Taxes */}
                    <div className="service">
                        <h2 className="privacy-subtitle">6. Commandes internationales : Douanes et taxes d'importation</h2>
                        <p className="para">
                            Pour les expéditions hors du pays d'origine, des **droits de douane, taxes ou frais d'importation** peuvent être appliqués par les autorités locales. Ces frais sont à la **charge exclusive du client**. Eravist n'a aucun contrôle sur ces frais et n'est pas responsable des retards causés par les services douaniers.
                        </p>
                    </div>

                    {/* 7. Colis endommagés ou perdus */}
                    <div className="service">
                        <h2 className="privacy-subtitle">7. Gestion des envois endommagés ou égarés</h2>
                        <p className="para">
                            Si votre commande arrive endommagée ou ne vous parvient pas dans les délais prévus, veuillez contacter notre support client sans tarder en joignant des photos des dommages. Nous ouvrirons une enquête auprès du transporteur pour résoudre le problème et procéder, le cas échéant, à un remplacement ou un remboursement.
                        </p>
                    </div>

                    {/* 8. Expéditions multiples */}
                    <div className="service">
                        <h2 className="privacy-subtitle">8. Envois fractionnés</h2>
                        <p className="para">
                            Pour des raisons logistiques ou de disponibilité, il arrive que les articles d'une même commande soient expédiés séparément. Dans ce cas, vous recevrez un numéro de suivi pour chaque colis, sans frais de port supplémentaires par rapport au montant initial.
                        </p>
                    </div>

                    {/* 9. Contact Support Expédition */}
                    <div className="service">
                        <h2 className="privacy-subtitle">9. Support client et assistance livraison</h2>
                        <p className="para">Une question sur votre statut de livraison ? Notre équipe est là pour vous aider :</p>
                        <p className="para"><strong>Email Support :</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>Email Logistique :</strong> {NEXT_PUBLIC_EMAIL_2}</p>
                        <p className="para"><strong>Téléphone :</strong> {NEXT_PUBLIC_PHONE}</p>
                    </div>

                </div>
            </section>
            
            <WhatsAppButton />
            <Footer />
        </>
    );
}