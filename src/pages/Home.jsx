import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/products";
import { useCart } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addItem } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProducts()
      .then(data => mounted && setProducts(data))
      .catch(err => mounted && setError(err.message))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Productos</h1>
      <div className="grid">
        {products.map(p => (
          <article key={p.id} className="card">
            <Link to={`/product/${p.id}`}>
              <img src={p.image} alt={p.title} />
              <h3>{p.title}</h3>
            </Link>
            <p className="muted">${p.price}</p>
            <button className="btn" onClick={() => addItem(p, 1)}>Agregar</button>
          </article>
        ))}
      </div>
    </div>
  );
}