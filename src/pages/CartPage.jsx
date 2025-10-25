import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, updateQty, removeItem, total } = useCart();

  if (items.length === 0) return (
    <div>
      <h1>Carrito</h1>
      <p>Tu carrito está vacío. <Link to="/">Ir a productos</Link></p>
    </div>
  );

  return (
    <div>
      <h1>Carrito</h1>
      <ul className="cart-list">
        {items.map(p => (
          <li key={p.id} className="cart-item">
            <img src={p.image} alt={p.title} />
            <div>
              <h4>{p.title}</h4>
              <p className="muted">${p.price}</p>
              <label>
                Cant:
                <input type="number" min="1" value={p.qty} onChange={(e) => updateQty(p.id, Number(e.target.value))} />
              </label>
              <button className="btn-link" onClick={() => removeItem(p.id)}>Quitar</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-summary">
        <p>Total: ${total.toFixed(2)}</p>
        <Link to="/checkout" className="btn">Ir a checkout</Link>
      </div>
    </div>
  );
}