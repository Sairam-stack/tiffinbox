import React from "react";
import "../styles/cart.css";

export default function Cart({ cartItems, removeItem }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-panel">
      <h3>Cart</h3>
      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index}>
              {item.title} - ₹{item.price}{" "}
              <button className="remove-btn" onClick={() => removeItem(index)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <p>Total: ₹{total}</p>
    </div>
  );
}
