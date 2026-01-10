import './../about.css';
import HeaderSlim from '@/app/components/french/Header/HeaderSlim';
import Footer from '@/app/components/french/Footer/Footer';
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';

export default async function FAQPage() {

    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.eravist.com";
    const url_fr = BASE_URL + "/en/about/FAQ"
    const url_ar = BASE_URL + "/ar/about/FAQ"
    const url_en = BASE_URL + "/fr/about/FAQ"
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Comment puis-je passer une commande ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Parcourez nos produits, ajoutez les articles à votre panier et complétez le processus de paiement en saisissant vos informations de livraison et de règlement."
                }
            },
            {
                "@type": "Question",
                "name": "Quels modes de paiement sont acceptés ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nous acceptons les principales cartes de crédit/débit, PayPal et d'autres passerelles de paiement sécurisées. Tous les paiements sont traités de manière sécurisée."
                }
            },
            {
                "@type": "Question",
                "name": "Livrerez-vous à l'international ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Oui, nous livrons dans la plupart des pays du monde. Les frais de port et les délais de livraison varient selon la destination."
                }
            },
            {
                "@type": "Question",
                "name": "Quelle est votre politique de retour ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Vous pouvez retourner les articles sous 30 jours s'ils sont inutilisés, dans leur emballage d'origine et en état de revente."
                }
            },
            {
                "@type": "Question",
                "name": "Comment mes informations personnelles sont-elles protégées ?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nous stockons les informations personnelles de manière sécurisée et les utilisons uniquement pour traiter les commandes, communiquer avec nos clients et améliorer l'expérience d'achat."
                }
            }
        ]
    };

    return (
        <>
            <title>FAQ | Questions Fréquemment Posées | Eravist</title>
            <meta
                name="description"
                content="Trouvez des réponses rapides aux questions courantes sur les commandes, l'expédition, les retours et les paiements chez Eravist. Informations claires et utiles."
            />

            <link rel="canonical" href={url_fr} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <HeaderSlim />

            <section className="abt-section">
                <div className="container">
                    <div className="service">
                        <h1 className="privacy-title">Foire Aux Questions (FAQ)</h1>
                        <p className="para">Bienvenue sur la page FAQ d'Eravist ! Nous répondons ici aux questions les plus courantes sur nos produits, vos commandes, l'expédition et les retours. Si vous ne trouvez pas votre réponse, n'hésitez pas à contacter notre support.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">1. Commandes & Paiements</h2>
                        <h3 className="privacy-smtitle">1.1 Comment puis-je passer une commande ?</h3>
                        <p className="para">Pour passer commande, parcourez notre boutique, sélectionnez l'article de votre choix et cliquez sur "Ajouter au panier". Une fois prêt, accédez à votre panier et suivez les étapes de paiement.</p>

                        <h3 className="privacy-smtitle">1.2 Quels modes de paiement sont acceptés ?</h3>
                        <p className="para">Nous acceptons les cartes de crédit/débit (Visa, Mastercard), PayPal et d'autres solutions sécurisées. Vos coordonnées bancaires ne sont jamais stockées sur nos serveurs.</p>

                        <h3 className="privacy-smtitle">1.3 Puis-je modifier ou annuler ma commande ?</h3>
                        <p className="para">Les commandes peuvent être modifiées ou annulées uniquement si elles n'ont pas encore été expédiées. Contactez notre support immédiatement pour toute modification.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">2. Expédition & Livraison</h2>
                        <h3 className="privacy-smtitle">2.1 Quel est le délai de livraison ?</h3>
                        <p className="para">Les délais varient selon votre localisation. Une estimation est fournie lors du paiement. Les commandes internationales peuvent prendre plus de temps en raison des procédures douanières.</p>

                        <h3 className="privacy-smtitle">2.2 Livrez-vous à l'international ?</h3>
                        <p className="para">Oui, nous livrons dans le monde entier. Les frais de port et éventuelles taxes douanières dépendent de la destination finale.</p>

                        <h3 className="privacy-smtitle">2.3 Puis-je suivre mon colis ?</h3>
                        <p className="para">Dès l'expédition, vous recevrez un numéro de suivi par e-mail pour localiser votre colis sur le site du transporteur.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">3. Retours & Remboursements</h2>
                        <h3 className="privacy-smtitle">3.1 Quelle est votre politique de retour ?</h3>
                        <p className="para">Nous offrons un droit de retour de 30 jours. Les articles doivent être neufs, non utilisés et dans leur emballage d'origine.</p>

                        <h3 className="privacy-smtitle">3.2 Comment retourner un produit ?</h3>
                        <p className="para">Contactez notre service client pour obtenir les instructions de retour et l'adresse de notre centre de réception.</p>

                        <h3 className="privacy-smtitle">3.3 Quand recevrai-je mon remboursement ?</h3>
                        <p className="para">Les remboursements sont traités sous 5 à 7 jours ouvrables après réception et inspection de l'article retourné.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">4. Produits</h2>
                        <h3 className="privacy-smtitle">4.1 Vos produits sont-ils authentiques ?</h3>
                        <p className="para">Oui, tous les produits Eravist sont 100% authentiques et de haute qualité. Nous travaillons directement avec des fournisseurs de confiance.</p>

                        <h3 className="privacy-smtitle">4.2 Comment entretenir mon sac ?</h3>
                        <p className="para">Nous recommandons un nettoyage doux avec un chiffon humide. Évitez les produits chimiques agressifs ou le lavage en machine, sauf indication contraire.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">5. Comptes & Confidentialité</h2>
                        <h3 className="privacy-smtitle">5.1 Dois-je créer un compte pour commander ?</h3>
                        <p className="para">Non, mais un compte vous permet de suivre vos commandes plus facilement et d'enregistrer vos adresses pour vos futurs achats.</p>

                        <h3 className="privacy-smtitle">5.2 Mes données sont-elles protégées ?</h3>
                        <p className="para">Absolument. Vos informations sont utilisées uniquement pour le traitement de vos commandes et ne sont jamais vendues à des tiers.</p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">6. Support & Contact</h2>
                        <h3 className="privacy-smtitle">6.1 Comment contacter le service client ?</h3>
                        <p className="para">Vous pouvez nous joindre par e-mail à <strong>{NEXT_PUBLIC_EMAIL}</strong> ou via notre formulaire de contact. Nous répondons généralement sous 24 à 48 heures.</p>
                    </div>
                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </>
    );
}