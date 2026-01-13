"use client";
import { Span } from 'next/dist/trace';
import './../../checkout.css'
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Product {
    id: number;
    name: string;
    name_ar: string;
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
            const res = await fetch(`${API_URL}/api/checkout/ar/public/${id}`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });

            if (!res.ok) throw new Error("الطلب غير موجود");

            const data = await res.json();
            console.log(data)

            setProducts(data.items);
            setTotal(Number(data.total));
            setStatus(data.status);

            const created_at = new Date(data.created_at).toLocaleDateString("ar-MA", {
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

    // Translation of status labels
    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'pending': return 'قيد المراجعة';
            case 'shipped': return 'تم الشحن';
            case 'completed': return 'تم التوصيل';
            case 'canceled': return 'ملغى';
            default: return status;
        }
    };

    return (
        <div className="items" dir="rtl">

            {/* Search Bar */}
            <div className="item">
                <div className="order-info">
                    <div className="order-heading">
                        <h2 className="title">الطلب <strong>#{orderId=='your-order'? 'رقم طلبك' :orderId}</strong></h2>

                        <form onSubmit={handleSearch} className="order-search">
                            <input
                                type="search"
                                placeholder="رقم طلب آخر"
                                value={inputOrder}
                                onChange={(e) => setInputOrder(e.target.value)}
                            />
                            <button type="submit" aria-label="بحث">
                                <i className="icon-dark-search"></i>
                            </button>
                        </form>
                    </div>

                    {status ? (
                        <div className="order-meta">
                            <span className={"order-status " + status}>
                                {getStatusLabel(status)}
                            </span>
                            <div className="order-content">
                                {status === 'pending' && <p className="order-status-text">طلبك قيد المراجعة. بمجرد التأكيد، سيتم تفعيل عملية الشحن.</p>}
                                {status === 'shipped' && <p className="order-status-text">تم شحن طلبك وهو في الطريق إليك. مدة التوصيل المتوقعة: 0 إلى 7 أيام.</p>}
                                {status === 'completed' && <p className="order-status-text">تم توصيل طلبك بنجاح. شكراً لاختياركم إيرافيست.</p>}
                                {status === 'canceled' && <p className="order-status-text">تم إلغاء هذا الطلب ولن يتم شحنه.</p>}

                                <span className="order-date">تم الطلب بتاريخ {createdDate}</span>
                            </div>
                        </div>
                    ): <span className='error-msg'>نرجو كتابة رقم طلب صحيح</span>}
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
                                        <span className="name">{(item.name).substring(0,40)}</span>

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