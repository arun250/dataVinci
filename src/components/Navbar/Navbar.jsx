import "./Navbar.css";
import { useState } from "react";
import { FaBars, FaUser, FaSearch, FaShoppingBag } from "react-icons/fa";
import logo from "../../assets/logo.png"

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);

  return (
    <nav className="navbar">
      {/* Left Section */}
      <div className="navbar-left">
        {/* Mobile Hamburger */}
        <FaBars className="icon mobile-only" />

        {/* Desktop Button + Links */}
        <button className="desktop-only manuka-btn">
          WHICH MANUKA IS FOR ME?
        </button>
        <ul className="nav-links desktop-only">
          <li>Shop</li>
          <li>Explore</li>
         </ul>
      </div>

      {/* Center Logo */}
      <div className="navbar-center">
        <img
          src={logo}
          alt="logo"
          className="logo-icon"
        />
        
      </div>

      {/* Right Section */}
      <div className="navbar-right">
      <ul className="nav-links desktop-only">
        
          <li>About</li>
          <li>Rewards</li>
          <li>Contact</li>
        </ul>
        <FaUser className="icon" />
        <FaSearch className="icon" />
        <div className="cart">
          <FaShoppingBag className="icon" />
          <span className="cart-count">{cartCount}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
