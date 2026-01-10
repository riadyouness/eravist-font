import './../about.css';


import HeaderSlim from '@/app/components/french/Header/HeaderSlim'
import Footer from '@/app/components/french/Footer/Footer'
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';


export default async function TermsPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.eravist.com";
    const url = BASE_URL + "/fr/about//terms-conditions"
    const url_en = BASE_URL + "/en/about//terms-conditions"
    const url_ar = BASE_URL + "/ar/about//terms-conditions"

    const termsSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Conditions Générales d'Utilisation Eravist - Contrat d'Utilisation Officiel",
        "description": "Les conditions juridiques régissant l'utilisation du site Eravist, l'inscription, les politiques d'achat et les droits de propriété intellectuelle.",
        "url": url,
        "about": {
            "@type": "AboutPage",
            "name": "Conditions Générales"
        }
    };

    return (
        <>
            <title>Conditions Générales d'Utilisation | Contrat de Vente Eravist</title>
            <meta
                name="description"
                content="Lisez les conditions générales officielles d'Eravist. Informations sur l'utilisation du site, les politiques d'achat, les paiements sécurisés et les droits de propriété."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
            />

            <HeaderSlim />
            
            <section className="abt-section">
                <div className="container">
                    
                    {/* Introduction */}
                    <div className="service">
                        <h1 className="privacy-title">Conditions Générales d'Utilisation et Contrat de l'Utilisateur Eravist</h1>
                        <p className="para">
                            Bienvenue sur <strong>Eravist</strong> ! En accédant ou en utilisant notre site web, {BASE_URL}, vous acceptez de vous conformer aux présentes **Conditions Générales**. Veuillez les lire attentivement avant d'utiliser nos services ou de passer commande. Ces conditions constituent un contrat juridique entre vous et Eravist. Si vous n'acceptez pas ces termes, nous vous prions de ne pas utiliser notre plateforme.
                        </p>
                    </div>

                    {/* 1. Conditions Générales */}
                    <div className="service">
                        <h2 className="privacy-subtitle">1. Conditions Générales et Acceptation</h2>
                        <p className="para">
                            Eravist est spécialisé dans la vente de sacs à dos haut de gamme, d'accessoires de voyage et de solutions d'organisation. Les présentes conditions régissent l'accès au site, l'achat de nos produits et l'utilisation de nos services associés. Elles s'appliquent à tous les visiteurs, clients et membres inscrits sur notre plateforme. Nous nous réservons le droit de modifier ces termes à tout moment pour refléter les évolutions légales ou opérationnelles.
                        </p>
                    </div>

                    {/* 2. Inscription et Sécurité */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. Inscription, Compte Utilisateur et Sécurité</h2>
                        <p className="para">
                            Pour accéder à certaines fonctionnalités (suivi de commande, liste de souhaits), vous pouvez être amené à créer un compte. Vous vous engagez à fournir des informations exactes, complètes et à jour. La confidentialité de vos identifiants de connexion relève de votre entière responsabilité. En cas de suspicion d'une **utilisation non autorisée** de votre compte ou de toute faille de sécurité, vous devez nous en informer immédiatement. Eravist ne pourra être tenu responsable des pertes résultant d'une négligence dans la protection de vos accès.
                        </p>
                    </div>

                    {/* 3. Commandes et Paiement */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. Commandes, Prix et Paiements Sécurisés</h2>
                        <p className="para">
                            En passant commande, vous déclarez avoir la capacité juridique de contracter. Vous garantissez que les informations de paiement fournies sont valides et vous nous autorisez à débiter le montant total de la commande. Les prix affichés sont susceptibles d'être modifiés sans préavis, mais les produits seront facturés sur la base des tarifs en vigueur au moment de la validation de la commande.
                        </p>
                        <p className="para">
                            Tous les paiements sont **traités de manière sécurisée** par des prestataires tiers certifiés (Stripe, PayPal, ou passerelles locales). Eravist ne stocke jamais vos données bancaires sensibles sur ses serveurs afin de garantir une sécurité maximale.
                        </p>
                    </div>

                    {/* 4. Expédition et Livraison */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. Expédition, Livraison et Transfert de Risques</h2>
                        <p className="para">
                            Nous nous efforçons d'expédier vos sacs à dos dans les plus brefs délais. Cependant, les délais de livraison sont indicatifs et dépendent de votre localisation, de la méthode d'expédition choisie et de la disponibilité des stocks. Eravist ne peut être tenu responsable des retards causés par les transporteurs ou les procédures douanières internationales. Le **transfert des risques** de perte ou de dommage intervient au moment où le colis est remis au transporteur ou livré à l'adresse indiquée.
                        </p>
                    </div>

                    {/* 5. Retours et Remboursements */}
                    <div className="service">
                        <h2 className="privacy-subtitle">5. Politique de Retour, Remboursement et Échange</h2>
                        <p className="para">
                            Votre satisfaction est notre priorité. Nous proposons une politique de **retour facile sous 30 jours**. Pour être éligible, le produit doit être retourné dans son état d'origine, non utilisé, avec toutes les étiquettes et dans son emballage initial.
                        </p>
                        <ul className="ul">
                            <li>Les articles doivent être intacts et propres à la revente.</li>
                            <li>Les demandes de retour doivent être soumises via notre support client officiel.</li>
                            <li>Les frais d'expédition pour le retour sont à la charge du client, sauf si le produit reçu est défectueux ou erroné.</li>
                            <li>Les remboursements sont effectués sur le mode de paiement original sous 5 à 7 jours ouvrés après réception et inspection du colis.</li>
                        </ul>
                    </div>

                    {/* 6. Conduite de l'Utilisateur */}
                    <div className="service">
                        <h2 className="privacy-subtitle">6. Code de Conduite et Interdictions</h2>
                        <p className="para">En utilisant notre site, vous vous engagez à ne pas :</p>
                        <ul className="ul">
                            <li>Utiliser le site à des **fins illégales** ou contraires à l'ordre public.</li>
                            <li>Tenter d'accéder sans autorisation aux systèmes informatiques ou réseaux d'Eravist.</li>
                            <li>Diffuser des virus, des logiciels malveillants ou tout autre code nuisible.</li>
                            <li>Porter atteinte aux droits de propriété intellectuelle de la marque ou de tiers.</li>
                            <li>Collecter des données personnelles d'autres utilisateurs sans leur consentement.</li>
                        </ul>
                    </div>

                    {/* 7. Propriété Intellectuelle */}
                    <div className="service">
                        <h2 className="privacy-subtitle">7. Droits de Propriété Intellectuelle et Propriété</h2>
                        <p className="para">
                            Tout le contenu présent sur {BASE_URL} — incluant les images, logos, textes, designs de sacs à dos et vidéos — est la propriété exclusive d'Eravist ou de ses concédants de licence. Toute reproduction, distribution ou utilisation de ces éléments sans autorisation écrite préalable est strictement interdite. Toutes les **marques déposées** affichées appartiennent à leurs propriétaires respectifs.
                        </p>
                    </div>

                    {/* 8. Responsabilité */}
                    <div className="service">
                        <h2 className="privacy-subtitle">8. Exonération et Limitation de Responsabilité</h2>
                        <p className="para">
                            Dans toute la mesure permise par la loi, Eravist décline toute responsabilité pour les dommages indirects, accessoires ou consécutifs résultant de l'utilisation ou de l'incapacité à utiliser nos produits et services. Le site est fourni **"en l'état"** et **"selon disponibilité"**, sans garantie d'absence d'erreurs ou d'interruptions techniques mineures.
                        </p>
                    </div>

                    {/* 9. Liens Tierces */}
                    <div className="service">
                        <h2 className="privacy-subtitle">9. Liens Externes et Services de Tiers</h2>
                        <p className="para">
                            Notre site peut contenir des liens vers des services tiers (processeurs de paiement, transporteurs comme DHL ou Aramex). Nous n'exerçons aucun contrôle sur ces services et déclinons toute responsabilité quant à leurs contenus ou leurs politiques de confidentialité. Nous vous recommandons de consulter les conditions propres à chaque partenaire.
                        </p>
                    </div>

                    {/* 10. Droit Applicable */}
                    <div className="service">
                        <h2 className="privacy-subtitle">10. Droit Applicable et Règlement des Litiges</h2>
                        <p className="para">
                            Les présentes Conditions Générales sont régies par les lois en vigueur au Maroc (ou votre pays de siège). Tout litige relatif à l'interprétation ou à l'exécution de ces termes sera soumis à la juridiction compétente des tribunaux locaux.
                        </p>
                    </div>

                    {/* 11. Modifications */}
                    <div className="service">
                        <h2 className="privacy-subtitle">11. Modifications de la Politique et Mises à jour</h2>
                        <p className="para">
                            Nous nous réservons le droit de modifier ce contrat à tout moment. La version la plus récente sera toujours disponible sur cette page. En continuant à utiliser notre site après une mise à jour, vous signifiez votre acceptation des nouvelles dispositions.
                        </p>
                    </div>

                    {/* 12. Contact */}
                    <div className="service">
                        <h2 className="privacy-subtitle">12. Coordonnées pour les Demandes Juridiques</h2>
                        <p className="para">Pour toute question concernant nos conditions ou vos commandes, n'hésitez pas à nous contacter :</p>
                        <p className="para"><strong>Email :</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>Téléphone :</strong> {NEXT_PUBLIC_PHONE}</p>
                    </div>

                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </>
    );
}