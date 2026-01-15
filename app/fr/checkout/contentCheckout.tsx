"use client";

import { useContext, useEffect, useState } from "react";
import "./checkout.css";
import Cookies from "js-cookie";
import Link from "next/link";
import { CartContext } from "@/app/CartContext";
import { useRouter } from "next/navigation";

interface Product {
    id: number;
    name: string;
    name_fr: string;
    price: number;
    discount: number;
    quantity: number;
    subtotal: number;
}

function ContentCheckout() {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const [products, setProducts] = useState([]);
    const [accept, setAccept] = useState(false);

    const [total, setTotal] = useState(0);
    const [success, setSuccess] = useState("");
    const [cookiesCart, setCookiesCart] = useState<Product[]>([]);
    const router = useRouter();

    useEffect(() => {
        verifyCart();
    }, []);

    const verifyCart = async () => {
        const savedCart = Cookies.get("cartlist");
        const cart = savedCart ? JSON.parse(savedCart) : [];

        const response = await fetch(`${API_URL}/api/checkout/fr/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cart })
        });

        const data = await response.json();
        const updatedItems = data.items.map((item: Product) => {
            setProducts(data.items)
            return {
                ...item,
                id: data.id,
                quantity: data.quantity
            };
        });

        setCookiesCart(updatedItems);
        setTotal(data.total);
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        if (!accept) {
            setSuccess("Vous devez accepter les conditions générales pour procéder au paiement.");
            alert("Vous devez accepter les conditions générales pour procéder au paiement.");
            return;
        }

        const formData = {
            fullName: e.target.fullName.value,
            email: e.target.email.value,
            phone: e.target.phone.value,
            address: e.target.address.value,
            items: products,
            total: total,
            status: "pending",
        };

        try {
            const response = await fetch(
                `${API_URL}/api/checkout/save-order`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            if (!response.ok) throw new Error("Erreur serveur");

            const data = await response.json();

            Cookies.set("cartlist", JSON.stringify([]), { expires: 300 });
            // Redirection vers la route française
            router.push("/fr/checkout/track-order/" + data.orderId);

        } catch (error) {
            console.error("Le paiement a échoué:", error);
            setSuccess("Le paiement a échoué. Veuillez réessayer plus tard.");
        }
    };


    return (
        <div className="items">
            <div className="item">
                <div className="checkout-form">
                    <div className="heading">
                        <h1 className="title">Informations de livraison</h1>
                    </div>

                    <form className="form" onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="field">
                                <label htmlFor="fullName" className="label-text">Nom complet</label>
                                <input type="text" name="fullName" className="input" placeholder='Votre nom et prénom' required />
                            </div>

                            <div className="field">
                                <label htmlFor="phone" className="label-text">Numéro de téléphone</label>
                                <input type="tel" name="phone" className="input" pattern="[0-9+\s\-()]{6,}" placeholder='06... / 07...' required />
                            </div>
                        </div>
                        <div className="field">
                            <label htmlFor="email" className="label-text">E-mail*</label>
                            <input type="email" name="email" className="input" placeholder='exemple@mail.com' />
                        </div>

                        <div className="field">
                            <label htmlFor="address" className="label-text">Adresse / Lieu de livraison</label>
                            <textarea name="address" className="input" rows={3} required placeholder='Quartier, Rue, N°, Ville...' ></textarea>
                        </div>

                        <div className={`term ${accept ? "active" : ""}`} onClick={() => setAccept(!accept)}>
                            <input
                                type="checkbox"
                                id="accept"
                                checked={accept}
                                onChange={() => { }} 
                            />
                            <label htmlFor="accept" onClick={(e) => e.stopPropagation()}>
                                En continuant, j'accepte les
                                <Link href="/en/about/terms-conditions"  className="link"> Conditions Générales </Link>
                                et la
                                <Link href="/fr/about/privacy-policy" className="link"> Politique de Confidentialité</Link>,
                                et je confirme ma commande.
                            </label>
                        </div>
                        <div className="actions">
                            <button type="submit" className="btn-confirm">Confirmer la commande</button>
                        </div>

                        {success && <p className="error-msg" style={{ color: 'red', marginTop: '10px' }}>{success}</p>}
                    </form>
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
                                            <span className="name">{(item.name_fr).substring(0, 40)}</span>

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

export default ContentCheckout;