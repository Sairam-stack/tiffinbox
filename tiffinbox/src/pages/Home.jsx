import React, { useState } from "react";
import Navbar from "../components/Navbar";
import MenuCard from "../components/MenuCard";
import Cart from "../components/Cart";
import "../styles/home.css";
import RestaurantCard from "../components/RestaurantCard";
//import RestaurantCard from "../components/RestaurantCard";



export default function Home() {
  const menu = [
    { id: 1, title: "Paneer Tiffin", price: 199, img: "/assets/paneer.webp" },
    { id: 2, title: "Veg Thali", price: 149, img: "/assets/thali.webp" },
    { id: 3, title: "Breakfast Box", price: 129, img: "/assets/breakfast.webp" },
  ];

  const [cart, setCart] = useState([]);

  const handleAdd = (item) => setCart([...cart, item]);

  const handleRemove = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const handleOrder = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }
    const itemsList = cart.map((item) => item.title).join(", ");
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    alert(`Order Placed!\nItems: ${itemsList}\nTotal: ₹${total}`);
    setCart([]); // Clear cart after order
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />

      <div className="menu-grid">
        {menu.map((item) => (
          <MenuCard key={item.id} item={item} onAdd={() => handleAdd(item)} />
        ))}
      </div>

      <button className="order-btn" onClick={handleOrder}>
        Order Now ({cart.length})
      </button>

      <Cart cartItems={cart} removeItem={handleRemove} />
    </div>
  );
}
