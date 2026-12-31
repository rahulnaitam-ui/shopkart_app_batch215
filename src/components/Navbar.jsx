import "./Navbar.css";
import './Profile.css'
import Logo from "../assets/ShopKart.png";
import {FaCircleUser , FaCartShopping, FaSearchengin } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  return (
    <div>
      <div className="top-bar">
        <div className="container-fluid">
          <span className="new-badge">NEW</span>
          Free shipping on orders above ₹499 | Easy 7-day returns
        </div>
      </div>
      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          {/* Logo */}
          <a className="navbar-brand" href="/">
            <img src={Logo} alt="ShopKart" className="shopkart-logo" />
          </a>
          <div className="dropdown category-dropdown">
            <button
              className="category-btn dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              {" "}
              All Categories{" "}
            </button>
            <ul className="dropdown-menu">
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Electronics{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Fashion{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Home & Kitchen{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Beauty & Personal Care{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Sports & Fitness{" "}
                </a>{" "}
              </li>
              <li>
                {" "}
                <a className="dropdown-item" href="#">
                  {" "}
                  Books & Stationery{" "}
                </a>{" "}
              </li>
            </ul>
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#shopKartNavbar"
          >
            <span className="navbar-toggler-icon"></span>{" "}
          </button>

          {/* Navigation */}
          <div className="collapse navbar-collapse" id="shopKartNavbar">
            <ul className="navbar-nav main-nav">
              <li className="nav-item">
                {" "}
                <a className="nav-link active" href="/">
                  {" "}
                  Home
                </a>{" "}
              </li>
              <li className="nav-item">
                {" "}
                <a className="nav-link" href="/products">
                  {" "}
                  Products
                </a>
              </li>
              <li className="nav-item">
                {" "}
                <a className="nav-link" href="#">
                  {" "}
                  Deals{" "}
                </a>{" "}
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
            {/* Search */}
            <div className="search-box">
              <input type="text" placeholder="Search for products..." />
              <button className="search-btn">
                <FaSearchengin />
              </button>
            </div>
            {/* Icons */}
            <div className="nav-actions">
              <Link
                className="cart-wrapper"
                to="/cart"
                aria-label={`Shopping cart, ${cartCount} items`}
              >
                <FaCartShopping />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </Link>
            </div>


            <div className="dropdown account-dropdown">
              <button
                className="account-btn"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                aria-label="My Account"
              >
                <FaCircleUser />
              </button>

              <ul className="dropdown-menu account-menu">
                <li>
                  {" "}
                  <a className="dropdown-item" href="/login">
                    Login
                  </a>{" "}
                </li>
                <li>
                  <a className="dropdown-item" href="/register">
                    Register
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
