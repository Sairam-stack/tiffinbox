import React from "react";
import "../styles/navbar.css";

export default function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="logo">Tiffinbox</div>
      <div className="cart">
        🛒 {cartCount} items
      </div>
    </nav>
  );
}
