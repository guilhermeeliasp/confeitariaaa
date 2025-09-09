'use client';
import { use } from "react";
import { boloDePote } from "../data/Produtos";
import useAlerts from "../hooks/useAlerts";
import "./cards.css";
import HeartLike from "./HeartLike";

export default function Cards() {
  const { confirmAlert, doubleAlert } = useAlerts();
  return (
    <section className="cards-section">
      <h1 className="cards-title">BOLOS DE POTE</h1>
      <main className="cards-container">
        {boloDePote.map((product, index) => (
          <div key={index} className="card">
            <div className="card-image">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="card-content">
              <div>
                <div className="texto-btn">
                  <h3 className="card-title">{product.title}</h3>
                  <HeartLike initialCount={product.like} />
                </div>
              </div>
              <h3 className="card-title">{product.title}</h3>

              <p className="card-description">{product.description}</p>
              <button className="card-button" onClick={()=> doubleAlert()}>
                Comprar: {product.price}
              </button>
            </div>
          </div>
        ))}
      </main>
    </section>
  );
}
