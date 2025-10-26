import React, { useState } from "react";
import MenuCard from "./MenuCard";
import "../styles/restaurantCard.css";

export default function RestaurantCard({ restaurant, onAdd }) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="restaurant-card">
      <h2>{restaurant.name}</h2>
      <button
        className="view-menu-btn"
        onClick={() => setShowMenu(!showMenu)}
      >
        {showMenu ? "Hide Menu" : "View Menu"}
      </button>

      {showMenu && (
        <div className="menu-grid">
          {restaurant.menu.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={() => onAdd(item)} />
          ))}
        </div>
      )}
    </div>
  );
}
