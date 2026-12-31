import "./Product.css";
import { FaCartShopping } from "react-icons/fa6";

const products = [
  {
    id: 1,
    name: "boAt Rockerz 450",
    category: "Electronics",
    price: 1599,
    rating: 4.5,
    reviews: 1200,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Noise ColorFit Pro 4",
    category: "Electronics",
    price: 2999,
    rating: 4.6,
    reviews: 2300,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Red Tape Sneakers",
    category: "Fashion",
    price: 2099,
    rating: 4.5,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Levi's Jeans",
    category: "Fashion",
    price: 2099,
    rating: 4.5,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "boAt Airdopes 141",
    category: "Electronics",
    price: 1299,
    rating: 4.4,
    reviews: 3400,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "iPhone 17 Pro Max",
    category: "Electronics",
    price: 124000,
    rating: 4.9,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    name: "Men's Casual Shirt",
    category: "Fashion",
    price: 899,
    rating: 4.3,
    reviews: 760,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    name: "Minimalist Table Lamp",
    category: "Home & Kitchen",
    price: 1199,
    rating: 4.5,
    reviews: 540,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
  },
];

const Products = ({ addToCart }) => {
  return (
    <main className="products-page">
      <section className="products-content" aria-label="Product catalog">
        <aside className="filter-sidebar" aria-label="Product filters">
          <div className="filter-title">
            <h2>FILTERS</h2>
            <button type="button">Clear All</button>
          </div>

          <div className="filter-group">
            <h3>Categories</h3>
            <label><input type="checkbox" /> Electronics</label>
            <label><input type="checkbox" /> Fashion</label>
            <label><input type="checkbox" /> Home &amp; Kitchen</label>
            <label><input type="checkbox" /> Beauty</label>
            <label><input type="checkbox" /> Sports</label>
            <label><input type="checkbox" /> Books</label>
          </div>

          <div className="filter-group">
            <h3>Price Range</h3>
            <input type="range" min="199" max="20000" aria-label="Maximum price" />
            <div className="price-range">
              <span>₹199</span>
              <span>₹20,000+</span>
            </div>
          </div>

          <div className="filter-group">
            <h3>Ratings</h3>
            <label><input type="checkbox" /> ⭐⭐⭐⭐⭐ &amp; above</label>
            <label><input type="checkbox" /> ⭐⭐⭐⭐☆ &amp; above</label>
            <label><input type="checkbox" /> ⭐⭐⭐☆☆ &amp; above</label>
          </div>

          <div className="filter-group">
            <h3>Availability</h3>
            <label><input type="checkbox" /> In Stock</label>
            <label><input type="checkbox" /> Out of Stock</label>
          </div>
        </aside>

        <div className="products-area">
          <div className="products-header">
            <p>Showing all products</p>
            <span>{products.length} products</span>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  {product.discount && (
                    <span className="discount-badge">-{product.discount}</span>
                  )}
                  <button
                    className="wishlist-button"
                    type="button"
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    ♡
                  </button>
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>

                <div className="product-info">
                  <small>{product.category}</small>
                  <h2>{product.name}</h2>
                  <div className="rating">
                    <span aria-label={`${product.rating} out of 5 stars`}>★</span>
                    {product.rating}
                    <span className="review-count">({product.reviews})</span>
                  </div>
                  <div className="product-price">
                    ₹{product.price.toLocaleString("en-IN")}
                    {product.originalPrice && (
                      <del>₹{product.originalPrice.toLocaleString("en-IN")}</del>
                    )}
                  </div>
                  <button
                    className="add-cart-button"
                    type="button"
                    onClick={() => addToCart(product)}
                  >
                    <FaCartShopping aria-hidden="true" /> Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Products;
