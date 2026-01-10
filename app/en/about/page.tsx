import './about.css'

import HeaderSlim from '@/app/components/english/Header/HeaderSlim'
import Footer from '@/app/components/english/Footer/Footer'
import WhatsAppButton from '@/app/components/english/Footer/WhatsAppButton';

export default async function AboutPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const url = BASE_URL + "/en/about"
    const url_ar = BASE_URL + "/ar/about"
    const url_fr = BASE_URL + "/fr/about"

    const aboutPageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "name": "About Eravist: Our History, Mission, and Commitment to Excellence",
                "description": "Learn about Eravist's journey in creating premium backpacks and accessories. Explore our mission, history, and dedication to quality craftsmanship.",
                "url": url,
                "about": {
                    "@type": "AboutPage",
                    "name": "About Us"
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
            <title>About Eravist: Our History, Mission, and Premium Craftsmanship</title>
            <meta
                name="description"
                content="Explore the Eravist story. From our humble beginnings to becoming a leader in premium backpacks and lifestyle accessories, discover how we prioritize quality and innovation."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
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
                    <div className="service">
                        <h1 className="privacy-title">About Eravist: Our Story, Mission, and Commitment to Quality</h1>
                        <p className="para">
                            Welcome to the world of <strong>Eravist</strong>, where every stitch tells a story of ambition, and every design is a testament to our pursuit of perfection. In an era where the pace of life is faster than ever, we believe that your gear should not only keep up but also empower your journey. Eravist is more than just a brand; it is a lifestyle choice for the modern pioneer, the urban professional, and the global traveler who refuses to compromise on <strong>style, functionality, or durability</strong>.
                        </p>
                        <p className="para">
                            Our philosophy is rooted in the idea that a backpack is not just a container for your belongings—it is a mobile office, a travel companion, and a reflection of your identity. This belief drives us to create <strong>premium backpacks</strong>, sophisticated accessories, and innovative organizational tools that help you navigate the complexities of modern life with ease and elegance.
                        </p>
                    </div>

                    {/* SECTION 2: HISTORY & HERITAGE */}
                    <div className="service" id="history">
                        <h2 className="privacy-subtitle">1. Our History and Brand Heritage: A Journey of Purpose</h2>

                        <p className="para">
                            The Eravist journey began with a simple yet profound observation within the vibrant markets of <strong>Morocco</strong>: the gear available to local explorers was at a crossroads. One could find traditional bags with immense soul but little technical utility, or international brands that, while functional, lacked a connection to the rugged, diverse landscapes of North Africa. Eravist was born in this gap—a brand designed to synthesize <strong>high-performance utility with the timeless aesthetics of Moroccan craftsmanship</strong>. Founded by a team of designers and lifelong hikers, our mission was to create an ecosystem for the modern traveler that felt both high-end and indestructible.
                        </p>

                        <p className="para">
                            In our early years, we chose the difficult path. Instead of outsourcing our vision, we spent countless hours in the small, bustling workshops of Morocco, collaborating with master leatherworkers and textile artisans. We experimented with the raw materials found in our local markets—durable canvases and treated hides—testing how they could be integrated with modern ergonomic structures. We didn't just want to make another bag; we wanted to solve the specific problems of the <strong>modern Moroccan commuter and the Atlas mountain trekker</strong>. We studied weight distribution across the spine for long-distance hikes and analyzed how local materials could be reinforced to protect expensive electronics in a tech-dependent world.
                        </p>

                        <p className="para">
                            As we moved into our second year, the "Eravist Signature" began to emerge. This was the era where we mastered the "Hybrid Build"—the art of taking the best materials the Moroccan market had to offer and pairing them with <strong>military-grade fabrics and world-class hardware</strong>. We realized that for a backpack to be truly elite, it needed to survive the humidity of Tangier, the dust of the South, and the urban hustle of Casablanca. Our obsession with sourcing the finest components meant our supply chain was complex to build, but it ensured that an Eravist bag would be a lifelong companion, not a seasonal purchase.
                        </p>

                        <p className="para">
                            The middle years of our history were marked by a strategic expansion into the <strong>global hiking market</strong>. As Eravist grew, we didn't just focus on our own manufacturing; we became a curated destination for outdoor excellence. We began importing and partnering with <strong>top-tier international hiking and backpacking brands</strong>, bringing the world’s most advanced gear to the Moroccan doorstep. This global dialogue transformed our design language. By seeing how international brands approached minimalist North American or European needs, we refined our own local production to be more versatile, inclusive, and technically sophisticated.
                        </p>

                        <p className="para">
                            A pivotal moment in our heritage was the <strong>"Quality Revolution" of 2018</strong>. We decided to bring our rigorous testing in-house, investing in machinery that simulates years of mountain wear in just a few days. We proved that a Moroccan-born lifestyle brand could possess the technical soul of an international engineering firm. By utilizing local materials, we maintained a smaller carbon footprint and supported the local economy, proving that "Premium" and "Local" are not mutually exclusive. It was during this time that Eravist moved from being a local startup to a recognized authority in organizational gear across the region.
                        </p>

                        <p className="para">
                            Furthermore, our history is inextricably linked to the stories of our community. We remember the first time a customer emailed us to say their Eravist bag protected their gear during a sudden storm in the High Atlas, and the digital nomad who told us our hidden compartments kept their life structured while traveling through the Sahara. These testimonials became the heartbeat of our company. They reminded us that while we manufacture textile products, we are actually in the business of providing <strong>peace of mind, security, and the confidence to explore</strong>.
                        </p>

                        <p className="para">
                            Today, Eravist has evolved into a trusted hub for adventurers. We stand at the intersection of <strong>tradition and technology</strong>. We have maintained our commitment to quality, innovation, and customer satisfaction, ensuring that as we grow, the soul of our products remains unchanged. We still treat every new design, whether it's a locally crafted daypack or a high-tech imported hiking rig, with the same reverence and scrutiny as we did our very first prototype in those early, cramped workshops.
                        </p>

                        <p className="para">
                            When you look at an Eravist product today, you aren't just looking at fabric and thread; you are looking at years of research, hundreds of iterations, and a legacy of Moroccan passion. We have successfully scaled our operations without losing the "small-workshop" attention to detail. Every product in our collection—whether born in our local markets or sourced from the best international brands—is <strong>built to last, designed to impress, and engineered to empower</strong> the next generation of explorers. We are proud of our Moroccan roots, and we are excited to be the gear that carries you toward your next horizon.
                        </p>
                    </div>
                    {/* SECTION 3: MISSION */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. The Eravist Core Mission</h2>
                        <p className="para">
                            Our mission is clear: to provide <strong>functional, stylish, and durable products</strong> that enhance your daily life. We strive to be the silent partner in your success, providing the tools you need to organize your world so you can focus on what truly matters.
                        </p>
                        <p className="para">
                            We aim to redefine the standards of the carry-goods industry by proving that <strong>sustainability and luxury</strong> are not mutually exclusive. By using long-lasting materials, we encourage a "buy less, buy better" mentality, reducing the environmental impact caused by the fast-fashion cycle of disposable products. Our mission extends beyond the product itself; we want to inspire a community of organized, efficient, and adventurous individuals who take pride in their gear.
                        </p>
                    </div>

                    {/* SECTION 4: CORE VALUES */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. Our Guiding Values: The Pillars of Excellence</h2>
                        <p className="para">
                            At Eravist, our values are the compass that guides every decision we make, from the initial sketch of a new product to the way we handle customer inquiries.
                        </p>
                        <ul className="ul">
                            <li>
                                <strong>Uncompromising Quality:</strong> We don’t cut corners. From YKK zippers to ballistic nylon and reinforced stitching, we select <strong>premium materials</strong> that can withstand the rigors of daily use and extreme travel conditions.
                            </li>
                            <li>
                                <strong>Customer-Centric Innovation:</strong> We listen. Our design process often starts with customer feedback. We are constantly iterating our designs to include features like RFID protection, hidden security pockets, and integrated charging ports to meet the evolving needs of our users.
                            </li>
                            <li>
                                <strong>Ethical Responsibility:</strong> We believe in doing business the right way. This means ensuring fair labor practices in our supply chain and seeking out eco-friendly manufacturing processes that minimize waste.
                            </li>
                            <li>
                                <strong>Integrity in Design:</strong> We believe that form should follow function. Our aesthetic is minimalist and timeless, ensuring that your Eravist bag looks as relevant five years from now as it does today.
                            </li>
                        </ul>
                    </div>

                    {/* SECTION 5: PRODUCT ECOSYSTEM */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. Our Product Range: Engineering for Life</h2>
                        <p className="para">
                            The Eravist product ecosystem is meticulously curated to cover every aspect of the modern professional and traveler’s needs. We don't just sell bags; we sell <strong>organizational solutions</strong>.
                        </p>
                        <div className="sub-service">
                            <h3>Premium Backpacks</h3>
                            <p className="para">
                                Our flagship backpacks are designed for the high-achiever. Whether you are heading to a boardroom meeting or catching a cross-continental flight, our backpacks offer dedicated laptop compartments, ergonomic shoulder straps, and breathable back panels to ensure maximum comfort.
                            </p>
                        </div>
                        <div className="sub-service">
                            <h3>Functional Organizers & Pocket Bags</h3>
                            <p className="para">
                                For those who value the "Everyday Carry" (EDC) philosophy, our pocket bags and tech organizers are essential. They keep your cables, chargers, and small essentials neatly tucked away, ending the frustration of digging through a cluttered bag.
                            </p>
                        </div>
                        <div className="sub-service">
                            <h3>Travel Accessories</h3>
                            <p className="para">
                                From sleek cardholders to durable luggage tags, our accessories are designed to add a touch of sophistication to your travel ensemble while providing the rugged durability Eravist is known for.
                            </p>
                        </div>
                    </div>

                    {/* SECTION 6: WHY CHOOSE US */}
                    <div className="service">
                        <h2 className="privacy-subtitle">5. Why Choose Eravist? The Competitive Edge</h2>
                        <p className="para">
                            In a world of endless choices, why do thousands of customers choose Eravist? It comes down to the details. We obsess over the millimeters that make a handle more comfortable. We test our fabrics against rain, heat, and friction.
                        </p>
                        <ul className="ul">
                            <li><strong>Tested Durability:</strong> Our products undergo rigorous stress testing to ensure they can handle heavy loads without failing.</li>
                            <li><strong>Versatile Style:</strong> Our designs transition seamlessly from the gym to the office to a weekend getaway.</li>
                            <li><strong>Community Trust:</strong> With thousands of satisfied users globally, our reputation is built on the real-world performance of our gear.</li>
                            <li><strong>Hassle-Free Experience:</strong> We offer a seamless shopping journey, from secure checkout to responsive support and easy returns.</li>
                        </ul>
                    </div>

                    {/* SECTION 7: MANUFACTURING PHILOSOPHY */}
                    <div className="service">
                        <h2 className="privacy-subtitle">6. Our Manufacturing Philosophy</h2>
                        <p className="para">
                            Behind every Eravist product is a complex process of engineering. We partner with world-class manufacturers who share our vision for excellence. We don't believe in mass production at the expense of quality. Instead, we produce in smaller batches, allowing for <strong>superior quality control</strong>. Every single item is inspected by hand before it leaves our facility to ensure it meets our exacting standards.
                        </p>
                        <p className="para">
                            We are also deeply committed to transparency. We want our customers to know where their products come from and how they are made. By maintaining close relationships with our factory partners, we ensure that every Eravist bag is produced in an environment that respects both the workers and the craft.
                        </p>
                    </div>

                    {/* SECTION 8: LOOKING TO THE FUTURE */}
                    <div className="service">
                        <h2 className="privacy-subtitle">7. Looking to the Future</h2>
                        <p className="para">
                            As we look ahead, Eravist is committed to staying at the forefront of the lifestyle and travel industry. We are currently exploring smart-fabrics, modular bag systems, and even deeper integrations for the digital nomad. Our goal is to continue growing alongside our community, adapting to the ways the world moves and works.
                        </p>
                        <p className="para">
                            We invite you to join us on this journey. Whether you are an old friend of the brand or discovering us for the first time, we are honored to be a part of your daily adventures.
                        </p>
                    </div>

                    {/* SECTION 9: CONTACT */}
                    <div className="service">
                        <h2 className="privacy-subtitle">8. Get in Touch with Our Team</h2>
                        <p className="para">
                            We believe that a brand is nothing without its community. We love hearing your stories, your feedback, and even your critiques. It is your input that helps us become better every single day.
                        </p>
                        <p className="para"><strong>Email Support:</strong> {NEXT_PUBLIC_EMAIL} (Available 24/7 for your inquiries)</p>
                        <p className="para"><strong>Direct Phone:</strong> {NEXT_PUBLIC_PHONE}</p>
                        <p className="para"><strong>Corporate Office:</strong> Visit our contact page for location details and wholesale inquiries.</p>
                    </div>

                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </>
    )
}