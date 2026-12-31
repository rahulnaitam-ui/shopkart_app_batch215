import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheck,
  FaMinus,
  FaPlus,
  FaTrash,
} from "react-icons/fa6";
import "./Cart.css";

const formatPrice = (amount) => `₹${amount.toLocaleString("en-IN")}`;
const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_FEE = 49;

const Cart = ({ cart, dispatch }) => {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const placeOrder = () => {
    dispatch({ type: "CLEAR_CART" });
    setOrderPlaced(true);
  };

  return (
    <main className="cart-page">
      <header className="cart-heading">
        <div>
          <p className="cart-eyebrow">YOUR SHOPPING BAG</p>
          <h1>Shopping Cart</h1>
          <p className="cart-item-count">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        <Link className="cart-continue-link" to="/products">
          <FaArrowLeft aria-hidden="true" />
          Continue shopping
        </Link>
      </header>

      {cart.length === 0 ? (
        <section className="cart-empty">
          <div className="cart-empty-icon" aria-hidden="true">🛍️</div>
          <h2>Your cart is waiting</h2>
          <p>Looks like you haven’t added anything to your cart yet.</p>
          <Link className="cart-primary-button" to="/products">
            Explore products
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items-panel" aria-label="Items in your cart">
            <div className="cart-items-heading">
              <h2>Cart items</h2>
              <button
                className="cart-clear-button"
                type="button"
                onClick={() => dispatch({ type: "CLEAR_CART" })}
              >
                <FaTrash aria-hidden="true" />
                Clear cart
              </button>
            </div>

            <div className="cart-table-wrap">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Price</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Subtotal</th>
                    <th scope="col"><span className="visually-hidden">Remove</span></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td data-label="Product">
                        <div className="cart-product">
                          <img src={item.image} alt="" />
                          <div>
                            <span className="cart-product-category">{item.category}</span>
                            <h3>{item.name}</h3>
                          </div>
                        </div>
                      </td>
                      <td data-label="Price" className="cart-price">
                        {formatPrice(item.price)}
                      </td>
                      <td data-label="Quantity">
                        <div className="cart-quantity">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            disabled={item.quantity === 1}
                            onClick={() => dispatch({ type: "DECREASE_QUANTITY", id: item.id })}
                          >
                            <FaMinus aria-hidden="true" />
                          </button>
                          <span aria-live="polite">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => dispatch({ type: "INCREASE_QUANTITY", id: item.id })}
                          >
                            <FaPlus aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                      <td data-label="Subtotal" className="cart-line-total">
                        {formatPrice(item.price * item.quantity)}
                      </td>
                      <td className="cart-remove-cell">
                        <button
                          className="cart-remove-button"
                          type="button"
                          aria-label={`Remove ${item.name} from cart`}
                          onClick={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}
                        >
                          <FaTrash aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="cart-summary" aria-label="Order summary">
            <h2>Order Summary</h2>
            <div className="cart-summary-row">
              <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <strong className={shipping === 0 ? "cart-free-shipping" : ""}>
                {shipping === 0 ? "FREE" : formatPrice(shipping)}
              </strong>
            </div>
            {subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
              <p className="cart-shipping-note">
                Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
              </p>
            )}
            <div className="cart-summary-total">
              <span>Total</span>
              <strong>{formatPrice(subtotal + shipping)}</strong>
            </div>
            <button className="cart-checkout-button" type="button" onClick={placeOrder}>
              Place order
            </button>
            <p className="cart-secure-note">Secure checkout · Easy 7-day returns</p>
          </aside>
        </div>
      )}

      {orderPlaced && (
        <div className="cart-modal-backdrop">
          <section
            className="cart-success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-success-title"
          >
            <div className="cart-success-icon"><FaCheck aria-hidden="true" /></div>
            <h2 id="cart-success-title">Order placed successfully!</h2>
            <p>Thanks for shopping with ShopKart. Your order is being prepared.</p>
            <button
              className="cart-primary-button"
              type="button"
              onClick={() => setOrderPlaced(false)}
            >
              Continue shopping
            </button>
          </section>
        </div>
      )}
    </main>
  );
};

export default Cart;
