
import React from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Dessert from "./Dessert";
import Order from "./Order";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";

function App() {

  const cartItems = useSelector(
    globalState => globalState.cart.cartItems
  );

  return (
    <BrowserRouter>

      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

      <div className="app-container">

        {/* Zomato Navigation Bar */}
        <nav className="navbar">

          {/* Logo */}
          <Link to="/home" className="company-logo">
            <h1>Forkly</h1>
          </Link>

          {/* Navigation Menu */}
          <div className="nav-menu">

            <Link to="/home" className="nav-link">
              <span className="nav-icon">🏠</span>
              Home
            </Link>

            <Link to="/veg" className="nav-link">
              <span className="nav-icon">🥗</span>
              Veg
            </Link>

            <Link to="/nonveg" className="nav-link">
              <span className="nav-icon">🍗</span>
              Non-Veg
            </Link>
            <Link to="/dessert" className="nav-link">
               <span className="nav-icon">🍰</span>
                Dessert
            </Link>
            <Link to="/order" className="nav-link">
               <span className="nav-icon">📦</span>
                 My Orders
            </Link>

            <Link to="/aboutus" className="nav-link">
              <span className="nav-icon">ℹ️</span>
              About Us
            </Link>

            <Link to="/cart" className="nav-link cart-link">
              <span className="nav-icon">🛒</span>
              Cart
              <span className="cart-count">
                {cartItems.length}
              </span>
            </Link>

          </div>

        </nav>

        {/* Page Content */}
        <main className="main-content">

          <Routes>
            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/dessert" element={<Dessert />} />
            <Route path="/order" element={<Order />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
