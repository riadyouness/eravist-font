import ContentOrder from "./OrderClient";
import './../../checkout.css'
import Link from "next/link";

interface OrderPageProps {
  params: { order: string };
}

// ✅ Server Component
export default async function OrderPage({ params }: OrderPageProps) {
  const { order } = await params;

  // SEO metadata localized
  const title = `Suivre votre commande #${order} | Eravist`;
  const description = `Consultez le statut de votre commande #${order} sur Eravist. Visualisez vos articles, quantités et le prix total facilement.`;
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const canonical = `${BASE_URL}/fr/checkout/track-order/${order}`;

  return (
    <>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="noindex, nofollow" />
        
        {/* Open Graph / Social */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Eravist" />
        <meta property="og:locale" content="fr_MA" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />

      <section className="checkout">
            <div className="checkout-header">
                <div className="container">
                    <Link href="/fr" className="logo-link">
                        <img src="/logo.svg" width={24} alt="Eravist" />
                        <span>eravist</span>
                    </Link>

                    <Link href="/fr/shop" className="btn-back">
                        Retour à la boutique
                    </Link>
                </div>
            </div>

            <ContentOrder order={order} />

            <div className="copyright-sm">
                <p>© Tous droits réservés | 2022 - 2026 ERAVIST STORES.</p>
            </div>
        </section>
    </>
  );
}