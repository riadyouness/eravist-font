import './../about.css';

// Importation des composants version française
import HeaderSlim from '@/app/components/french/Header/HeaderSlim'
import Footer from '@/app/components/french/Footer/Footer'
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';

export default async function ReturnPolicyPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.eravist.com";
    const url_en = BASE_URL + "/en/about/return-policy";
    const url_ar = BASE_URL + "/ar/about/return-policy";
    const url_fr = BASE_URL + "/fr/about/return-policy";

    const returnPolicySchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Politique de Retour, Remboursement et Échange Eravist",
        "description": "Guide complet sur le délai de retour de 30 jours d'Eravist, l'éligibilité aux remboursements et les procédures d'échange.",
        "url": url_fr,
        "mainEntity": {
            "@type": "ReturnPolicy",
            "description": "Politique d'Eravist pour les retours et remboursements, permettant 30 jours après la livraison.",
            "url": url_fr,
            "returnPolicyCountry": "Global",
            "returnPolicyCategory": "http://schema.org/FullRefund",
            "merchantReturnDays": 30,
            "returnFees": "http://schema.org/CustomerPays", 
            "inStoreReturnsAllowed": false,
            "returnMethod": "http://schema.org/ReturnByMail",
            "customerRemorseReturnFees": {
                "@type": "MonetaryAmount",
                "currency": "MAD",
                "value": "0"
            },
            "itemCondition": "http://schema.org/NewCondition", 
            "refundType": "http://schema.org/Money",
            "applicableProductType": "http://schema.org/Product"
        }
    };

    return (
        <>
            <title>Politique de Retour sous 30 Jours | Remboursements et Échanges Eravist</title>
            <meta
                name="description"
                content="Eravist propose une politique de retour et de remboursement de 30 jours sur les articles non utilisés. Apprenez comment initier un retour ou un échange."
            />
            <link rel="canonical" href={url_fr} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(returnPolicySchema) }}
            />

            <HeaderSlim />

            <section className="abt-section">
                <div className="container">
                    <div className="service">
                        <h1 className="privacy-title">Politique de Retour, Remboursement et Échange sous 30 Jours Eravist</h1>
                        <p className="para">Chez <strong>Eravist</strong>, nous voulons que vous soyez entièrement satisfait de votre achat. Notre **Politique de Retour et de Remboursement sous 30 jours** garantit un processus équitable et simple pour nos clients tout en maintenant des règles claires pour protéger les deux parties. Veuillez lire attentivement cette politique avant de finaliser votre commande.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">1. Éligibilité et Délai de Retour de 30 Jours</h2>
                        <p className="para">Vous pouvez retourner vos produits dans un délai de **30 jours** suivant la réception de votre commande, sous réserve des conditions suivantes :</p>
                        <ul className="ul">
                            <li>Les articles doivent être inutilisés, non portés et dans leur **état d'origine**.</li>
                            <li>Les produits doivent être retournés dans l'emballage d'origine avec toutes les étiquettes, accessoires et manuels inclus.</li>
                            <li>Les produits personnalisés ne sont pas éligibles au retour, sauf s'ils sont défectueux.</li>
                            <li>Les articles en solde ou avec remise peuvent avoir des restrictions de retour spécifiques indiquées au moment de l'achat.</li>
                        </ul>
                        <p className="para">Les produits ne respectant pas ces critères peuvent être refusés ou faire l'objet d'une décote sur le remboursement.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">2. Comment Initier un Retour ou un Échange</h2>
                        <p className="para">Pour commencer une procédure de retour ou d'échange, veuillez suivre ces étapes :</p>
                        <ul className="ul">
                            <li>Contactez notre équipe de support client à l'adresse **{NEXT_PUBLIC_EMAIL}** ou via notre formulaire de contact.</li>
                            <li>Indiquez votre numéro de commande et le motif du retour ou de l'échange.</li>
                            <li>Notre équipe vous fournira les instructions nécessaires et une autorisation de retour d'article (RMA) si applicable.</li>
                        </ul>
                        <p className="para">Veuillez ne pas renvoyer d'articles sans approbation préalable, car les retours non approuvés peuvent être rejetés ou retardés.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">3. Frais et Expédition de Retour</h2>
                        <p className="para">Les frais d'expédition pour les retours standard (changement d'avis) sont à la charge du client, sauf si l'article est défectueux ou erroné. Nous recommandons d'utiliser un mode d'expédition avec suivi. Eravist n'est pas responsable des colis perdus ou endommagés lors du transport de retour.</p>
                        <p className="para">Pour les articles défectueux ou incorrects, nous fournirons des étiquettes d'expédition prépayées et couvrirons l'intégralité des frais.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">4. Traitement des Remboursements et Délais</h2>
                        <p className="para">Une fois que nous aurons reçu et inspecté le produit retourné, votre remboursement sera traité selon les règles suivantes :</p>
                        <ul className="ul">
                            <li>Les remboursements seront émis sur le mode de paiement original sous **5 à 7 jours ouvrables** après inspection.</li>
                            <li>Les frais d'expédition initiaux ne sont pas remboursables, sauf en cas d'article défectueux.</li>
                            <li>Des remboursements partiels peuvent être accordés si l'article n'est pas dans son état d'origine.</li>
                        </ul>
                        <p className="para">Vous recevrez une confirmation par e-mail une fois le remboursement effectué.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">5. Échanges et Remplacements</h2>
                        <p className="para">Si vous souhaitez échanger un produit contre une taille, une couleur ou un modèle différent, veuillez suivre le processus de retour. Les échanges dépendent de la disponibilité des stocks. Le nouvel article sera expédié une fois le retour inspecté.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">6. Articles Défectueux ou Endommagés</h2>
                        <p className="para">Si vous recevez un article défectueux, veuillez nous en informer dans les **7 jours** suivant la livraison. Nous nous engageons à :</p>
                        <ul className="ul">
                            <li>Fournir une étiquette de retour prépayée.</li>
                            <li>Offrir un remboursement complet ou un remplacement sans frais supplémentaires.</li>
                            <li>Traiter votre demande en priorité pour minimiser tout désagrément.</li>
                        </ul>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">7. Articles non Retournables (Vente Finale)</h2>
                        <p className="para">Certains articles ne peuvent pas être retournés pour des raisons de sécurité ou d'hygiène :</p>
                        <ul className="ul">
                            <li>Produits personnalisés ou sur mesure (sauf défaut).</li>
                            <li>Cartes cadeaux ou contenu numérique téléchargeable.</li>
                            <li>Articles marqués comme **"Vente Finale"** ou **"Non Retournable"**.</li>
                        </ul>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">8. Politique d'Annulation de Commande</h2>
                        <p className="para">Vous pouvez annuler votre commande avant son expédition. Une fois expédiée, la commande ne peut plus être annulée mais peut être retournée conformément à la présente politique. Contactez-nous **immédiatement** pour toute demande d'annulation.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">9. Retours Internationaux et Droits de Douane</h2>
                        <p className="para">Pour les commandes internationales, les clients sont responsables des frais de retour. Les droits de douane et taxes payés lors de l'importation ne sont pas remboursables par Eravist.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">10. Informations de Contact</h2>
                        <p className="para">Pour toute question ou pour initier un retour, veuillez contacter notre équipe dédiée :</p>
                        <p className="para"><strong>Email :</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>Téléphone :</strong> {NEXT_PUBLIC_PHONE}</p>
                        <p className="para">Nous nous efforçons de répondre sous 24 à 48 heures pour vous guider tout au long du processus.</p>
                    </div>
                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </>
    );
}