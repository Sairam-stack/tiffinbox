import React from "react";
import "../styles/menuCard.css";

export default function MenuCard({ item, onAdd }) {
  return (
    <div className="card">
      <img src={item.img} alt={item.title} className="card-image" />
      <h3>{item.title}</h3>
      <p>₹{item.price}</p>
      <button onClick={() => onAdd(item)}>Add</button>
    </div>
  );
}
