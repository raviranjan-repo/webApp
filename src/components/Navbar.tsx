
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/home" className="navbar-brand">
          Aartech Business Solutions
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/home" className="navbar-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/product" className="navbar-link">
              Products
            </Link>
          </li>
          <li>
            <Link to="/aboutus" className="navbar-link">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/contactus" className="navbar-link">
              Contact
            </Link>
          </li>
          <li>
            <Link to="/login" className="navbar-link">
              Login
            </Link>
          </li>
        </ul>
        <div className="navbar-social-icons">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebook />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
