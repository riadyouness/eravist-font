"use client";
import { useState } from "react";
import "./track.css";
import Link from "next/link";
import Image from "next/image";

export default function Track() {
    const [trackId, setTrackId] = useState("");

    return (
        <section className="track-section ">


            <div className="row">
                <div className="banner-1">
                    <Image
                        src="banner-stadium.webp"
                        fill
                        className="object-cover"
                        priority
                        alt="Notre nouveau magasin d'équipement de voyage et de sacs à dos"
                    />
                </div>
                <div className="track-content">

                    <div className="item item-img">
                        <div className="heading">
                            <h2 className="logo-box">
                                <Image width={100} height={100} src="/logo.svg" alt="Eravist" />
                                <span>eravist</span>
                            </h2>
                            <h3 className="title-box">Livraison Rapide Partout au Maroc</h3>
                        </div>
                        <div className="box">
                            <p>
                                Nous livrons dans toutes les villes du Maroc, y compris Casablanca, Rabat,
                                Marrakech, Tanger, Fès, et bien d'autres. Les commandes sont expédiées rapidement et
                                gérées par des partenaires de livraison locaux de confiance.
                            </p>
                            <ul>
                                <li><i className="icon-true"></i> Délai de livraison : 24–72 heures</li>
                                <li><i className="icon-true"></i> Paiement à la livraison disponible</li>
                                <li><i className="icon-true"></i> Expédition sécurisée et fiable</li>
                            </ul>
                        </div>
                    </div>


                </div>
            </div>

            <div className="row">
                <div className="banner-2">
                    <Image
                        src="banner-store.jpg"
                        fill
                        className="object-cover"
                        priority
                        alt="Notre nouveau magasin d'équipement de voyage et de sacs à dos"
                    />    
                </div>
                <div className="track-content track-content-2">


                    <div className="item">
                        <div className="heading">
                            <h2 className="logo-box"></h2>
                            <h3 className="title-box">Suivez Votre Commande Facilement</h3>
                        </div>
                        <div className="box">
                            <p>
                                Après avoir confirmé votre commande, vous recevrez une référence de suivi.
                                Vous pouvez suivre l'état de votre envoi à tout moment et savoir exactement quand
                                votre commande arrivera.
                            </p>
                            <input
                                type="text"
                                placeholder="Entrez votre ID de suivi"
                                value={trackId}
                                onChange={(e) => setTrackId(e.target.value)}
                                className="track-input"
                            />
                            <Link
                                href={trackId ? `/fr/checkout/track-order/${trackId}` : "#"}
                                className="track-btn"
                            >
                                Suivre ma commande
                            </Link>
                        </div>
                    </div>



                </div>
            </div>



        </section>
    );
}
