"use client";
import { useState } from "react";
import "./track.css";
import Link from "next/link";
import Image from "next/image";

export default function Track() {
    const [trackId, setTrackId] = useState("");

    return (
        <section className="track-section">


            <div className="row">
                <div className="banner-1">
                    <Image
                        src="banner-store.jpg"
                        fill
                        className="object-cover"
                        priority
                        alt="Our New Travel Gear and Backpack Store"
                    />
                </div>
                <div className="track-content">


                    <div className="item item-img">
                        <div className="heading">
                            <h2 className="logo-box">  <Image width={100} height={100} src="/logo.svg" alt="Eravist" /> <span>eravist</span></h2>
                            <h3 className="title-box">Fast Shipping Across Morocco</h3>
                        </div>
                        <div className="box">
                            <p>
                                We deliver to all cities in Morocco, including Casablanca, Rabat,
                                Marrakech, Tangier, Fes, and more. Orders are shipped quickly and
                                handled by trusted local delivery partners.
                            </p>
                            <ul>
                                <li><i className="icon-true"></i> Delivery time: 24–72 hours</li>
                                <li><i className="icon-true"></i> Cash on Delivery available</li>
                                <li><i className="icon-true"></i> Secure and reliable shipping</li>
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
                        alt="Our New Travel Gear and Backpack Store"
                    />
                </div>
                <div className="track-content track-content-2">
                    <div className="item">
                        <div className="heading">
                            <h2 className="logo-box"></h2>
                            <h3 className="title-box">Track Your Order Easily</h3>
                        </div>
                        <div className="box">
                            <p>
                                After confirming your order, you will receive a tracking reference.
                                You can track your shipment status anytime and know exactly when
                                your order will arrive.
                            </p>
                            <input
                                type="text"
                                placeholder="Enter tracking ID"
                                value={trackId}
                                onChange={(e) => setTrackId(e.target.value)}
                                className="track-input"
                            />
                            <Link href={trackId ? `/en/checkout/track-order/${trackId}` : "#"} className="track-btn">
                                Track My Order
                            </Link>

                        </div>
                    </div>
                </div>
            </div>



        </section>
    );
}
