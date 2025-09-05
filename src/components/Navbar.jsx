import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react"; // using lucide-react icons
import "./Navbar.css";

const Navbar = () => {
  const cartCount = 3; // later replace with redux state

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/home" className="nav-logo">🛒 MyShop</Link>
      </div>
      <div className="nav-links">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/checkout" className="nav-link">Checkout</Link>
        <div className="cart-container">
          <ShoppingCart className="cart-icon" />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
