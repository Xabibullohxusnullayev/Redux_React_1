import React from "react";
import { Link } from "react-router-dom";
import "../header.css";

const Header = () => {
  return (
    <header className="hd-wrapper">
      <div className="hd-container">
        <Link to="/" className="hd-logo">
          Redux<span>Shop</span>
        </Link>

        <nav className="hd-nav">
          <Link to="/" className="hd-link">Home</Link>
          <Link to="/" className="hd-link">Cart</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
