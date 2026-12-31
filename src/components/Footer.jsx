import { Link } from "react-router-dom";
import { FaArrowRight, FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import Logo from "../assets/ShopKart.png";
import "./Footer.css";

const Footer = () => (
  <footer className="shop-footer">
    <div className="shop-footer-main">
      <div className="shop-footer-brand">
        <Link to="/" className="shop-footer-logo" aria-label="ShopKart home">
          <img src={Logo} alt="ShopKart" />
        </Link>
        <p>Everyday essentials, thoughtful finds, and a smoother way to shop.</p>
        <div className="shop-footer-socials" aria-label="Social media">
          <a href="https://www.facebook.com/" aria-label="Facebook"><FaFacebookF /></a>
          <a href="https://www.instagram.com/" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://x.com/" aria-label="X"><FaXTwitter /></a>
        </div>
      </div>

      <div className="shop-footer-links">
        <h2>Explore</h2>
        <Link to="/">Home</Link>
        <Link to="/products">Shop products</Link>
        <Link to="/about">About ShopKart</Link>
        <Link to="/contact">Contact us</Link>
      </div>

      <div className="shop-footer-links">
        <h2>Customer care</h2>
        <Link to="/contact">Help &amp; support</Link>
        <Link to="/contact">Shipping information</Link>
        <Link to="/contact">Returns &amp; exchanges</Link>
        <Link to="/login">My account</Link>
      </div>

      <div className="shop-footer-newsletter">
        <h2>Stay in the know</h2>
        <p>Discover new arrivals and offers in the ShopKart store.</p>
        <Link to="/products" className="shop-footer-cta">
          Explore the shop <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
    <div className="shop-footer-bottom">
      <span>© {new Date().getFullYear()} ShopKart. All rights reserved.</span>
      <span>Made for better everyday shopping.</span>
    </div>
  </footer>
);

export default Footer;
