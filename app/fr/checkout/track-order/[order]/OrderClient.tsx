"use client";
import './../../checkout.css'
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Product {
    id: number;
    name: string;
    name_fr: string;
    price: number;
    finalprice: number;
    discount: number;
    quantity: number;
    subtotal: number;
}

interface OrderClientProps {
    order: string;
}

export default function ContentOrder({ order: initialOrder }: OrderClientProps) {
    const [orderId, setOrderId] = useState(initialOrder);
    const [inputOrder, setInputOrder] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [createdDate, setCreatedDate] = useState('');
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrder(orderId);
    }, [orderId]);

    const fetchOrder = async (id: string) => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/checkout/fr/public/${id}`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });

            if (!res.ok) throw new Error("Commande non trouvée");

            const data = await res.json();

            setProducts(data.items);
            setTotal(Number(data.total));
            setStatus(data.status);

            const created_at = new Date(data.created_at).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric"
            });
            setCreatedDate(created_at);

        } catch (err) {
            console.error(err);
            setProducts([]);
            setTotal(0);
            setStatus('');
            setCreatedDate('');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputOrder.trim() !== '') {
            setOrderId(inputOrder.trim());
            setInputOrder('');
        }
    };

    // Traduction des libellés de statut pour l'affichage
    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'pending': return 'En attente';
            case 'shipped': return 'Expédiée';
            case 'completed': return 'Terminée';
            case 'canceled': return 'Annulée';
            default: return status;
        }
    };

    return (
        <div className="items">

            {/* Barre de recherche */}
            <div className="item">
                <div className="order-info">
                    <div className="order-heading">
                        <h2 className="title">Commande <strong>#{orderId=='your-order'? 'VotreCommande' :orderId}</strong></h2>

                        <form onSubmit={handleSearch} className="order-search">
                            <input
                                type="text"
                                placeholder="ID d'une autre commande"
                                value={inputOrder}
                                onChange={(e) => setInputOrder(e.target.value)}
                            />
                            <button type="submit" aria-label="Rechercher">
                                <i className="icon-dark-search"></i>
                            </button>
                        </form>
                    </div>

                    {status && (
                        <div className="order-meta">
                            <span className={"order-status " + status}>
                                {getStatusLabel(status)}
                            </span>
                            <div className="order-content">
                                {status === 'pending' && <p className="order-status-text">Votre commande est en cours de révision. Une fois confirmée, l'expédition sera activée.</p>}
                                {status === 'shipped' && <p className="order-status-text">Votre commande a été expédiée et est en route. Livraison estimée : 0 à 7 jours.</p>}
                                {status === 'completed' && <p className="order-status-text">Votre commande a été livrée. Merci de nous avoir choisis.</p>}
                                {status === 'canceled' && <p className="order-status-text">Cette commande a été annulée et ne sera pas expédiée.</p>}

                                <span className="order-date">Passée le {createdDate}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>


            <div className="item">
                <div className="checkout-card">
                    {total > 0 &&
                        <>
                            <h2 className="title">Résumé de la commande</h2>

                            <ul className="content-card">
                                {products.map((item: Product) => (
                                    <li key={item.id} className="line">
                                        <div className="col-line">
                                            {item.name_fr &&
                                                <span className="name">{(item.name_fr).substring(0, 40)}</span>
                                            }
                                            {item.discount > 0 && (
                                                <div className="discount-line">
                                                    <small className="price">
                                                        ({item.discount + '%' + ' - ' + Number(item.price).toFixed(2)})
                                                    </small> × {item.quantity}
                                                </div>
                                            )}
                                        </div>

                                        <span className="subtotal">
                                            {Number(item.subtotal).toFixed(2)} <small>MAD</small>
                                        </span>
                                    </li>
                                ))}

                                {total > 350 ? (
                                    <li className="save line">
                                        <span className="name">
                                            <strong>Livraison Gratuite</strong>
                                        </span>
                                        <span className="subtotal">
                                            0 <small>MAD</small>
                                        </span>
                                    </li>
                                ) : (
                                    <li className="line">
                                        <span className="name">
                                            <strong>Frais de livraison</strong>
                                        </span>
                                        <span className="subtotal">
                                            40 <small>MAD</small>
                                        </span>
                                    </li>
                                )}
                            </ul>

                            {total > 350 ?
                                <h2 className="total">
                                    Prix Total:<span>{Number(total).toFixed(2)} <small>MAD</small></span>
                                </h2>
                                :

                                <h2 className="total">
                                    Prix Total:<span>{(Number(total) + 40).toFixed(2)} <small>MAD</small></span>
                                </h2>

                            }
                        </>
                    }
                </div>
            </div>

        </div>
    );
}