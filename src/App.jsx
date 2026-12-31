
import { useEffect, useReducer } from "react";
import './App.css'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home'
import Products from './pages/Products'
import Navbar from './components/Navbar';
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

const CART_STORAGE_KEY = "shopkart-cart";

function getInitialCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) return [];

    return parsedCart.filter((item) =>
      Number.isFinite(item.id) &&
      typeof item.name === "string" &&
      Number.isFinite(item.price) &&
      item.price >= 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  } catch (error) {
    console.error("Unable to load the saved cart.", error);
    return [];
  }
}

function cartReducer(cart, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = cart.find((item) => item.id === action.product.id);
      if (existingItem) {
        return cart.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...cart, { ...action.product, quantity: 1 }];
    }
    case "INCREASE_QUANTITY":
      return cart.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    case "DECREASE_QUANTITY":
      return cart
        .map((item) =>
          item.id === action.id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
    case "REMOVE_ITEM":
      return cart.filter((item) => item.id !== action.id);
    case "CLEAR_CART":
      return [];
    default:
      return cart;
  }
}

function App() {
  const [cart, dispatch] = useReducer(cartReducer, undefined, getInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save the cart.", error);
    }
  }, [cart]);

  const addToCart = (product) => dispatch({ type: "ADD_ITEM", product });
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
    <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="products" element={<Products addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} dispatch={dispatch} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
