import { useMemo, useState } from "react";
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

const ITEMS_PER_PAGE = 6;
const MAX_PRODUCT_PRICE = Math.max(...products.map((product) => product.price));
const categories = [...new Set(products.map((product) => product.category))];

const Products = ({ addToCart }) => {
  const [sortBy, setSortBy] = useState("featured");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRODUCT_PRICE);
  const [minimumRating, setMinimumRating] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category);
      return (
        matchesCategory &&
        product.price <= maxPrice &&
        product.rating >= minimumRating
      );
    });

    switch (sortBy) {
      case "price-low-high":
        return filtered.slice().sort((first, second) => first.price - second.price);
      case "price-high-low":
        return filtered.slice().sort((first, second) => second.price - first.price);
      case "rating-high-low":
        return filtered.slice().sort((first, second) => second.rating - first.rating);
      case "rating-low-high":
        return filtered.slice().sort((first, second) => first.rating - second.rating);
      default:
        return filtered;
    }
  }, [maxPrice, minimumRating, selectedCategories, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const pageStart = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentPageProducts = filteredProducts.slice(pageStart, pageStart + ITEMS_PER_PAGE);
  const firstProductNumber = filteredProducts.length === 0 ? 0 : pageStart + 1;
  const lastProductNumber = Math.min(pageStart + ITEMS_PER_PAGE, filteredProducts.length);

  const toggleCategory = (category) => {
    setSelectedCategories((currentCategories) =>
      currentCategories.includes(category)
        ? currentCategories.filter((item) => item !== category)
        : [...currentCategories, category]
    );
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(MAX_PRODUCT_PRICE);
    setMinimumRating(0);
    setCurrentPage(1);
  };

  const changeSort = (event) => {
    setSortBy(event.target.value);
    setCurrentPage(1);
  };

  return (
    <main className="products-page">
      <section className="products-content" aria-label="Product catalog">
        <aside className="filter-sidebar" aria-label="Product filters">
          <div className="filter-title">
            <h2>FILTERS</h2>
            <button type="button" onClick={resetFilters}>Clear All</button>
          </div>

          <div className="filter-group">
            <h3>Categories</h3>
            {categories.map((category) => (
              <label key={category}>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                />
                {category}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h3>Price Range</h3>
            <input
              type="range"
              min="199"
              max={MAX_PRODUCT_PRICE}
              value={maxPrice}
              onChange={(event) => {
                setMaxPrice(Number(event.target.value));
                setCurrentPage(1);
              }}
              aria-label="Maximum price"
            />
            <div className="price-range">
              <span>₹199</span>
              <span>{maxPrice === MAX_PRODUCT_PRICE ? "All prices" : `Up to ₹${maxPrice.toLocaleString("en-IN")}`}</span>
            </div>
          </div>

          <div className="filter-group">
            <h3>Ratings</h3>
            {[5, 4, 3].map((rating) => (
              <label key={rating}>
                <input
                  type="radio"
                  name="minimum-rating"
                  checked={minimumRating === rating}
                  onChange={() => {
                    setMinimumRating(rating);
                    setCurrentPage(1);
                  }}
                />
                {rating} stars &amp; above
              </label>
            ))}
            {minimumRating > 0 && (
              <button
                className="clear-rating-filter"
                type="button"
                onClick={() => {
                  setMinimumRating(0);
                  setCurrentPage(1);
                }}
              >
                Any rating
              </button>
            )}
          </div>
        </aside>

        <div className="products-area">
          <div className="products-header">
            <p>
              Showing {firstProductNumber}–{lastProductNumber} of {filteredProducts.length} products
            </p>
            <label className="sort-control">
              <span>Sort by</span>
              <select value={sortBy} onChange={changeSort} aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating-high-low">Rating: High to Low</option>
                <option value="rating-low-high">Rating: Low to High</option>
              </select>
            </label>
          </div>

          {currentPageProducts.length > 0 ? (
            <div className="products-grid">
            {currentPageProducts.map((product) => (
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
          ) : (
            <div className="products-empty">
              <h2>No products match these filters</h2>
              <p>Try adjusting your category, price, or rating selection.</p>
              <button type="button" onClick={resetFilters}>Clear filters</button>
            </div>
          )}

          {totalPages > 1 && (
            <nav className="products-pagination" aria-label="Product pages">
              <button
                type="button"
                className="pagination-direction"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={page === currentPage ? "pagination-page active" : "pagination-page"}
                    aria-label={`Page ${page}`}
                    aria-current={page === currentPage ? "page" : undefined}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="pagination-direction"
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
};

export default Products;
