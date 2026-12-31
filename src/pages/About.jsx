import { Link } from "react-router-dom";
import { FaArrowRight, FaBoxOpen, FaHeart, FaShieldHeart, FaTruckFast } from "react-icons/fa6";
import HeroImage from "../assets/hero_product.png";
import "./About.css";

const brands = ["boAt", "Noise", "Red Tape", "Levi's", "Minimalist"];

const About = () => (
  <main className="about-page">
    <section className="about-hero">
      <div className="about-hero-content">
        <p className="about-eyebrow">A BETTER WAY TO SHOP</p>
        <h1>Good finds.<br /><span>Good feeling.</span></h1>
        <p className="about-hero-copy">
          ShopKart brings everyday favourites and thoughtful discoveries together,
          so finding what you need feels simple, personal, and enjoyable.
        </p>
        <Link className="about-hero-cta" to="/products">
          Explore products <FaArrowRight aria-hidden="true" />
        </Link>
        <div className="about-hero-promise">
          <span><FaTruckFast aria-hidden="true" /> Convenient delivery</span>
          <span><FaHeart aria-hidden="true" /> Picks you'll love</span>
        </div>
      </div>
      <div className="about-hero-visual">
        <div className="about-visual-glow" />
        <img src={HeroImage} alt="A selection of ShopKart products" />
        <div className="about-visual-note">
          <FaBoxOpen aria-hidden="true" />
          <span><strong>Made for everyday</strong><small>Little things, made easier</small></span>
        </div>
      </div>
      <div className="about-hero-decoration about-hero-decoration-one" />
      <div className="about-hero-decoration about-hero-decoration-two" />
    </section>

    <section className="about-trusted" aria-labelledby="about-trusted-title">
      <p className="about-eyebrow">A FEW FAMILIAR FAVOURITES</p>
      <h2 id="about-trusted-title">Shop brands you know and love</h2>
      <p className="about-trusted-copy">
        Discover popular names across the categories you shop every day.
      </p>
      <div className="about-brand-list">
        {brands.map((brand) => (
          <span className="about-brand" key={brand}>{brand}</span>
        ))}
      </div>
    </section>

    <section className="about-values">
      <div className="about-values-heading">
        <p className="about-eyebrow">THE SHOPKART PROMISE</p>
        <h2>Shopping should just feel easy.</h2>
      </div>
      <div className="about-value-card">
        <span className="about-value-icon"><FaShieldHeart aria-hidden="true" /></span>
        <h3>Thoughtful choices</h3>
        <p>A considered mix of everyday essentials and finds worth sharing.</p>
      </div>
      <div className="about-value-card">
        <span className="about-value-icon"><FaTruckFast aria-hidden="true" /></span>
        <h3>Convenience first</h3>
        <p>Browse, choose, and get on with your day. Shopping stays simple.</p>
      </div>
      <div className="about-value-card">
        <span className="about-value-icon"><FaHeart aria-hidden="true" /></span>
        <h3>Here to help</h3>
        <p>Questions along the way? Our contact page is just a click away.</p>
      </div>
    </section>
  </main>
);

export default About;
