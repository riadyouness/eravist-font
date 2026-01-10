"use client";
import "./cart.css";
import { useEffect, useState, useContext, useRef } from "react";
import Link from "next/link";
import { CartContext } from "@/app/CartContext";

interface CartItem {
  id: number;
  name: string;
  name_fr: string;
  slug: string;
  price: number;
  discount: number;
  image: string;
  quantity: number;
}

interface CartProps {
  active: boolean;
  onClose: () => void;
}

function Cart({ active, onClose }: CartProps) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  const { cartlist, updateCartQty, removeFromCart } = cartContext;

  const cartRef = useRef<HTMLDivElement>(null);

  // Fermer le panier lors d'un clic à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (active) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [active, onClose]);

  useEffect(() => {
    if (active) loadCartFromContext();
  }, [active, cartlist]);

  const loadCartFromContext = async () => {
    if (cartlist.length === 0) {
      setCartItems([]);
      setLoading(false);
      return;
    }

    try {
      const ids = cartlist.map(item => item.id);
      console.log(`${API_URL}/api/products/cart?ids=${ids.join(",")}`)
      const res = await fetch(`${API_URL}/api/products/cart?ids=${ids.join(",")}`);
      if (!res.ok) throw new Error("Échec du chargement des produits");
      const data: CartItem[] = await res.json();

      const items = data.map(item => {
        const saved = cartlist.find(c => c.id === item.id);

        return {
          ...item,
          quantity: saved?.quantity || 1,
          discount: item.discount || 0
        };
      });

      setCartItems(items);
    } catch (err) {
      console.error(err);
      setCartItems([]);
    }
    setLoading(false);
  };

  const handleIncreaseQty = (id: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.min(item.quantity + 1, 5);
          updateCartQty(id, newQty);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const handleDecreaseQty = (id: number) => {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;

    if (item.quantity > 1) {
      setCartItems(prev =>
        prev.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i)
      );
      updateCartQty(id, item.quantity - 1);
    } else {
      setCartItems(prev => prev.filter(i => i.id !== id));
      removeFromCart(id);
    }
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
    removeFromCart(id);
  };

  const getDiscountedPrice = (price: number, discount: number) => {
    if (!discount || discount <= 0) return price;
    return price - (price * discount) / 100;
  };

  const totalPrice = cartItems.reduce((sum, item) => {
    const finalPrice = getDiscountedPrice(item.price, item.discount);
    return sum + finalPrice * item.quantity;
  }, 0);

  if (loading) return <p className="loading">Chargement du panier...</p>;

  return (
    <div ref={cartRef} className={active ? "rightbox fr cart active" : "rightbox fr cart"}>
      <span className="close-icon" onClick={onClose}>
        <i className="icon-dark-arrow"></i>
      </span>

      <div className="heading">
        <h2 className="title">Votre Panier</h2>
      </div>

      <div className="content">
        {cartItems.length === 0 ? (
          <p className="empty-msg">Votre panier est vide</p>
        ) : (
          <div className="items">
            {cartItems.map(item => {
              const finalPrice = getDiscountedPrice(item.price, item.discount);

              return (
                <div className="item" key={item.id}>
                  <Link href={`/fr/product/${item.slug}`} className="item-name">
                    {item.name_fr
                      ? item.name_fr.substring(0, 40) + "..."
                      : item.name_fr}
                  </Link>

                  <Link href={`/fr/product/${item.slug}`}>
                    <span className="item-image">
                      <img src={API_URL + item.image} alt={item.name_fr} />
                    </span>
                  </Link>

                  <div className="item-quantity">
                    <button className="btn-qnt" onClick={() => handleDecreaseQty(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button className="btn-qnt" onClick={() => handleIncreaseQty(item.id)}>+</button>
                  </div>

                  <span className="item-price">
                    {item.quantity + ' x ' + (finalPrice * 1).toFixed(2)} <small>mad</small>
                  </span>

                  <div className="item-delete">
                    <button aria-label="supprimer le produit" className="btn-trash" onClick={() => handleRemoveItem(item.id)}>
                      <i className="icon-dark-trash"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="summer">
        <h3>Total: {totalPrice.toFixed(2)} <small>mad</small></h3>
        <Link href="/fr/checkout" className="btn-checkout">Commander</Link>
      </div>
    </div>
  );
}

export default Cart;