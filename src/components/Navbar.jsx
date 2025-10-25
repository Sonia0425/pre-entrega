import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { items } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">Mi Tienda</Link>
      </div>
      <nav className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/cart">Carrito ({items.length})</Link>
        <Link to="/checkout">Checkout</Link>
        {!user ? <Link to="/login">Login</Link> : <button className="link-btn" onClick={logout}>Salir</button>}
      </nav>
    </header>
  );
}