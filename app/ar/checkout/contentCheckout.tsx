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
    name_ar: string; // Updated for Arabic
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

        // Pointing to the Arabic verification endpoint
        const response = await fetch(`${API_URL}/api/checkout/ar/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cart })
        });

        const data = await response.json();
        console.log(data)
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
            setSuccess("يجب عليك قبول الشروط والأحكام للمتابعة إلى الدفع.");
            alert("يجب عليك قبول الشروط والأحكام للمتابعة إلى الدفع.");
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

            if (!response.ok) throw new Error("خطأ في الخادم");

            const data = await response.json();

            Cookies.set("cartlist", JSON.stringify([]), { expires: 300 });
            // Redirection to the Arabic order tracking route
            router.push("/ar/checkout/track-order/" + data.orderId);

        } catch (error) {
            console.error("فشل الدفع:", error);
            setSuccess("فشل الدفع. يرجى المحاولة مرة أخرى لاحقاً.");
        }
    };


    return (
        <div className="items" dir="rtl">
            <div className="item">
                <div className="checkout-form">
                    <div className="heading">
                        <h1 className="title">معلومات التوصيل</h1>
                    </div>

                    <form className="form" onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="field">
                                <label htmlFor="fullName" className="label-text">الاسم الكامل</label>
                                <input type="text" name="fullName" className="input" placeholder='الاسم والنسب' required />
                            </div>

                            <div className="field">
                                <label htmlFor="phone" className="label-text">رقم الهاتف</label>
                                <input type="tel" name="phone" className="input" pattern="[0-9+\s\-()]{6,}" dir="rtl" placeholder='...06 / ...07' required />
                            </div>
                        </div>
                        <div className="field">
                            <label htmlFor="email" className="label-text">البريد الإلكتروني*</label>
                            <input type="email" name="email" className="input" placeholder='example@mail.com' />
                        </div>

                        <div className="field">
                            <label htmlFor="address" className="label-text">العنوان / مكان التوصيل</label>
                            <textarea name="address" className="input" rows={3} required placeholder='الحي، الشارع، رقم المنزل، المدينة...' ></textarea>
                        </div>


                        <div  className={`term ${accept ? "active" : ""}`}
                            onClick={() => setAccept(!accept)}
                            style={{ direction: 'rtl', textAlign: 'right' }} >
                            <input
                                type="checkbox"
                                id="accept"
                                checked={accept}
                                onChange={() => { }}
                                style={{ marginLeft: '10px' }}/>
                            <label htmlFor="accept" onClick={(e) => e.stopPropagation()}>
                                بالمتابعة، أنا أوافق على
                                <Link href="/ar/about/terms-conditions" className="link"> الشروط والأحكام </Link>
                                و
                                <Link href="/ar/about/privacy-policy"  className="link"> سياسة الخصوصية </Link>
                                الخاصة بالموقع، وأؤكد طلبي.
                            </label>
                        </div>

                        <div className="actions">
                            <button type="submit" className="btn-confirm">تأكيد الطلب</button>
                        </div>

                        {success && <p className="error-msg" style={{ color: 'red', marginTop: '10px', textAlign: 'right' }}>{success}</p>}
                    </form>
                </div>
            </div>

            <div className="item">
                <div className="checkout-card">
                    {total > 0 &&
                        <>

                            <h2 className="title">ملخص الطلب</h2>

                            <ul className="content-card">
                                {products.map((item: Product) => (
                                    <li key={item.id} className="line">
                                        <div className="col-line">
                                            <span className="name">{(item.name_ar).substring(0, 40)}</span>

                                            {item.discount > 0 && (
                                                <div className="discount-line">
                                                    <small className="price">
                                                        ({item.discount + '%' + ' - ' + Number(item.price).toFixed(2)})
                                                    </small> × {item.quantity}
                                                </div>
                                            )}
                                        </div>

                                        <span className="subtotal">
                                            {Number(item.subtotal).toFixed(2)}
                                            <small title="درهم"> د.م</small>
                                        </span>
                                    </li>
                                ))}

                                {total > 350 ? (
                                    <li className="save line">
                                        <span className="name">
                                            <strong>توصيل مجاني</strong>
                                        </span>
                                        <span className="subtotal">
                                            0
                                            <small title="درهم"> د.م</small>
                                        </span>
                                    </li>
                                ) : (
                                    <li className="line">
                                        <span className="name">
                                            <strong>رسوم التوصيل</strong>
                                        </span>
                                        <span className="subtotal">
                                            40 <small>درهم</small>
                                        </span>
                                    </li>
                                )}
                            </ul>

                            {total > 350 ?
                                <h2 className="total">
                                    المجموع الإجمالي: <span>{Number(total).toFixed(2)} <small>درهم</small></span>
                                </h2>
                                :

                                <h2 className="total">
                                    المجموع الإجمالي: <span>{(Number(total) + 40).toFixed(2)} <small>درهم</small></span>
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