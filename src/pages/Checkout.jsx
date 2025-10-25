import React from "react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, total, clear } = useCart();

  const handlePlaceOrder = () => {
    // mock: "enviar" pedido
    alert("Pedido realizado. Gracias!");
    clear();
  };

  return (
    <div>
      <h1>Checkout</h1>
      <p>Productos a comprar:</p>
      <ul>
        {items.map(i => <li key={i.id}>{i.title} x {i.qty} — ${ (i.price * i.qty).toFixed(2) }</li>)}
      </ul>
      <p>Total: ${total.toFixed(2)}</p>
      <button className="btn" onClick={handlePlaceOrder}>Confirmar compra</button>
    </div>
  );
}