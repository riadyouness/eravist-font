import './about.css'

import HeaderSlim from '@/app/components/french/Header/HeaderSlim'
import Footer from '@/app/components/french/Footer/Footer'
import WhatsAppButton from '@/app/components/french/Footer/WhatsAppButton';

export default async function AboutPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const url = BASE_URL + "/fr/about"
    const url_en = BASE_URL + "/en/about"
    const url_ar = BASE_URL + "/ar/about"

    const aboutPageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "name": "À propos d'Eravist : Notre Histoire, Mission et Engagement envers l'Excellence",
                "description": "Découvrez le parcours d'Eravist dans la création de sacs à dos premium au Maroc. Explorez notre mission, notre histoire et notre dévouement à l'artisanat de qualité.",
                "url": url,
                "about": {
                    "@type": "AboutPage",
                    "name": "À Propos de Nous"
                }
            },
            {
                "@type": "Organization",
                "name": "Eravist",
                "url": BASE_URL,
                "logo": BASE_URL + "/logo.svg",
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": NEXT_PUBLIC_PHONE,
                    "contactType": "Customer Service",
                    "email": NEXT_PUBLIC_EMAIL
                }
            }
        ]
    };

    return (
        <>
            <title>À propos d'Eravist : Notre Histoire, Mission et Artisanat Premium</title>
            <meta
                name="description"
                content="Découvrez l'histoire d'Eravist. De nos humbles débuts au Maroc à notre place de leader en sacs à dos premium, découvrez notre passion pour l'innovation."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url} hrefLang="fr" />
            <link rel="alternate" href={url_ar} hrefLang="ar" />
            <link rel="alternate" href={url} hrefLang="x-default" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
            />

            <HeaderSlim />

            <section className="abt-section">
                <div className="container">

                    {/* SECTION 1: INTRODUCTION */}
                    <div className="service service-f">
                        <h1 className="privacy-title">À propos d'Eravist : Notre Histoire, Mission et Engagement Qualité</h1>
                        <p className="para">
                            Bienvenue dans l'univers d'<strong>Eravist</strong>, où chaque couture raconte une ambition et chaque design témoigne de notre quête de perfection. Dans une ère où le rythme de vie s'accélère, nous pensons que votre équipement ne doit pas seulement vous suivre, mais propulser votre voyage. Eravist est plus qu'une marque ; c'est un choix de vie pour le pionnier moderne, le professionnel urbain et le voyageur qui refuse de compromettre le <strong>style, la fonctionnalité ou la durabilité</strong>.
                        </p>
                        <p className="para">
                            Notre philosophie repose sur l'idée qu'un sac à dos n'est pas qu'un simple contenant — c'est un bureau mobile, un compagnon de route et le reflet de votre identité. Cette conviction nous pousse à créer des <strong>sacs à dos premium</strong>, des accessoires sophistiqués et des outils d'organisation innovants pour naviguer dans la complexité de la vie moderne avec aisance.
                        </p>
                    </div>

                    {/* SECTION 2: HISTORY & HERITAGE */}
                    <div id="history">
                        <div className="service" >
                            <h2 className="privacy-subtitle">1. Notre Histoire et Héritage : Un Voyage de Sens</h2>

                            <p className="para">
                                L'aventure Eravist a commencé par un constat simple mais profond au cœur des marchés dynamiques du <strong>Maroc</strong> : l'équipement disponible pour les explorateurs locaux était à la croisée des chemins. On trouvait soit des sacs traditionnels avec une âme immense mais peu d'utilité technique, soit des marques internationales fonctionnelles mais déconnectées des paysages escarpés d'Afrique du Nord. Eravist est né de ce vide — une marque conçue pour synthétiser <strong>l'utilité haute performance et l'esthétique intemporelle de l'artisanat marocain</strong>.
                            </p>

                            <p className="para">
                                À nos débuts, nous avons choisi la voie de la rigueur. Au lieu d'externaliser notre vision, nous avons passé des heures innombrables dans de petits ateliers marocains en effervescence, collaborant avec des maîtres artisans. Nous avons expérimenté les matières premières de nos marchés locaux — toiles robustes et cuirs traités — pour les intégrer à des structures ergonomiques modernes. Nous voulions résoudre les problèmes spécifiques du <strong>citadin marocain et du randonneur de l'Atlas</strong>, en étudiant la répartition du poids pour les longues marches et la protection de l'électronique de pointe.
                            </p>

                            <p className="para">
                                Lors de notre deuxième année, la "Signature Eravist" a émergé. C'est l'ère où nous avons maîtrisé la "Construction Hybride" : l'art d'associer les meilleurs matériaux du marché marocain à des <strong>tissus de qualité militaire et des composants techniques internationaux</strong>. Nous avons compris qu'un sac d'élite devait survivre à l'humidité de Tanger, à la poussière du Sud et au tumulte urbain de Casablanca. Cette obsession de la qualité a fait de chaque sac Eravist un compagnon de vie, et non un simple achat saisonnier.
                            </p>

                            <p className="para">
                                Le milieu de notre histoire a été marqué par une expansion stratégique vers le <strong>marché mondial de la randonnée</strong>. Eravist est devenu une destination de choix pour l'excellence outdoor. Nous avons commencé à importer et à collaborer avec les <strong>meilleures marques internationales de trekking</strong>, apportant l'équipement le plus avancé au monde sur le pas de la porte marocaine. Ce dialogue global a transformé notre design, rendant notre production locale plus polyvalente, inclusive et techniquement sophistiquée.
                            </p>

                            <p className="para">
                                Un moment charnière de notre héritage fut la <strong>"Révolution de la Qualité" en 2018</strong>. Nous avons décidé d'intégrer nos tests de résistance en interne, prouvant qu'une marque née au Maroc pouvait posséder l'âme technique d'une firme d'ingénierie mondiale. En utilisant des matériaux locaux, nous soutenons l'économie nationale tout en prouvant que "Premium" et "Local" sont parfaitement compatibles.
                            </p>

                            <p className="para">
                                Aujourd'hui, Eravist est le carrefour entre <strong>tradition et technologie</strong>. Chaque produit, qu'il soit issu de nos ateliers locaux ou sélectionné parmi les meilleures marques internationales, est <strong>conçu pour durer, dessiné pour impressionner et fabriqué pour inspirer</strong> la prochaine génération d'explorateurs. Nous sommes fiers de nos racines marocaines et honorés de porter vos ambitions vers de nouveaux horizons.
                            </p>
                        </div>
                    </div>


                    {/* SECTION 3: MISSION */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. La Mission Fondamentale d'Eravist</h2>
                        <p className="para">
                            Notre mission est claire : fournir des <strong>produits fonctionnels, élégants et durables</strong> qui améliorent votre quotidien. Nous aspirons à être le partenaire silencieux de votre succès, vous offrant les outils nécessaires pour organiser votre monde afin que vous puissiez vous concentrer sur l'essentiel.
                        </p>
                        <p className="para">
                            Nous visons à redéfinir les standards de l'industrie en prouvant que <strong>durabilité et luxe</strong> ne s'excluent pas. En privilégiant des matériaux pérennes, nous encourageons une mentalité de "consommer moins, mais mieux", réduisant ainsi l'impact environnemental de la mode jetable.
                        </p>
                    </div>

                    {/* SECTION 4: CORE VALUES */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. Nos Valeurs : Les Piliers de l'Excellence</h2>
                        <ul className="ul">
                            <li>
                                <strong>Qualité Sans Compromis :</strong> Nous ne prenons aucun raccourci. Des fermetures éclair YKK au nylon balistique, nous sélectionnons des <strong>matériaux premium</strong> capables de résister aux rigueurs de l'usage quotidien et des voyages extrêmes.
                            </li>
                            <li>
                                <strong>Innovation Centrée sur le Client :</strong> Notre processus de design intègre constamment vos retours : protection RFID, poches de sécurité cachées et ports de charge intégrés font partie de nos évolutions constantes.
                            </li>
                            <li>
                                <strong>Responsabilité Éthique :</strong> Nous croyons en une manière juste de faire du business, en garantissant des pratiques de travail équitables et en soutenant l'artisanat marocain.
                            </li>
                            <li>
                                <strong>Intégrité du Design :</strong> L'esthétique Eravist est minimaliste et intemporelle, garantissant que votre sac restera élégant dans cinq ans comme il l'est aujourd'hui.
                            </li>
                        </ul>
                    </div>

                    {/* SECTION 5: PRODUCT ECOSYSTEM */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. Notre Gamme de Produits : L'Ingénierie au Service de la Vie</h2>
                        <div className="sub-service">
                            <h3 className='privacy-sub-title'>Sacs à Dos Premium</h3>
                            <p className="para">
                                Nos modèles phares sont conçus pour ceux qui visent haut. Compartiments laptop dédiés, bretelles ergonomiques et panneaux dorsaux respirants assurent un confort maximal.
                            </p>
                        </div>
                        <div className="sub-service">
                            <h3 className='privacy-sub-title'>Organisateurs Fonctionnels</h3>
                            <p className="para">
                                Pour les adeptes de la philosophie "Everyday Carry" (EDC), nos pochettes et organisateurs tech gardent vos câbles et essentiels parfaitement rangés.
                            </p>
                        </div>
                        <div className="sub-service">
                            <h3 className='privacy-sub-title'>Accessoires de Voyage</h3>
                            <p className="para">
                                Des porte-cartes épurés aux étiquettes de bagages durables, nos accessoires ajoutent une touche de sophistication à vos déplacements.
                            </p>
                        </div>
                    </div>

                    {/* SECTION 6: WHY CHOOSE US */}
                    <div className="service">
                        <h2 className="privacy-subtitle">5. Pourquoi Choisir Eravist ?</h2>
                        <ul className="ul">
                            <li><strong>Durabilité Testée :</strong> Nos produits subissent des tests de stress rigoureux.</li>
                            <li><strong>Style Polyvalent :</strong> Un design qui passe sans effort du bureau à la salle de sport ou en randonnée.</li>
                            <li><strong>Confiance de la Communauté :</strong> Des milliers d'utilisateurs satisfaits au Maroc et à l'international.</li>
                            <li><strong>Expérience Sans Souci :</strong> Paiement sécurisé, support réactif et retours faciles.</li>
                        </ul>
                    </div>

                    {/* SECTION 7: MANUFACTURING PHILOSOPHY */}
                    <div className="service">
                        <h2 className="privacy-subtitle">6. Notre Philosophie de Fabrication</h2>
                        <p className="para">
                            Derrière chaque produit Eravist se cache un processus d'ingénierie complexe. Nous privilégions une production en petites séries pour un <strong>contrôle qualité supérieur</strong>. Chaque article est inspecté à la main avant de quitter nos locaux.
                        </p>
                    </div>

                    {/* SECTION 8: CONTACT */}
                    <div className="service">
                        <h2 className="privacy-subtitle">7. Contactez Notre Équipe</h2>
                        <p className="para"><strong>Support Email :</strong> {NEXT_PUBLIC_EMAIL} (Disponible 24h/24, 7j/7)</p>
                        <p className="para"><strong>Téléphone Direct :</strong> {NEXT_PUBLIC_PHONE}</p>
                        <p className="para"><strong>Siège Social :</strong> Consultez notre page contact pour les détails de localisation et les demandes de vente en gros.</p>
                    </div>

                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </>
    )
}