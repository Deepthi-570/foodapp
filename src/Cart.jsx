
import React from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from "./CartSlice";

import { toast } from "react-toastify";
import QRCode from "react-qr-code";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const deliveryCharge = cartItems.length > 0 ? 30 : 0;
  const grandTotal = subtotal + deliveryCharge;

  // Increment
  const handleIncrement = (item) => {
    dispatch(incrementQuantity(item.id));
    toast.success("Quantity increased!");
  };

  // Decrement
  const handleDecrement = (item) => {
    if (item.quantity === 1) {
      toast.warning("Minimum quantity is 1!");
      return;
    }

    dispatch(decrementQuantity(item.id));
    toast.info("Quantity decreased!");
  };

  // Remove
  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));
    toast.error(item.name + " removed from cart!");
  };

  // Clear cart
  const handleClearCart = () => {
    dispatch(clearCart());
    toast.info("Cart cleared successfully!");
  };

  // Place order
  const handleOrder = () => {
    toast.success("Scan the QR code to complete payment!");
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <h1>🛒 My Cart</h1>

        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Please add your favourite food items.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h1>🛒 My Cart</h1>

      <div className="cart-container">

        {cartItems.map((item) => (

          <div className="cart-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="cart-details">

              <h2>{item.name}</h2>

              <p>Price: ₹{item.price}</p>

              <p>
                Item Total: ₹{item.price * item.quantity}
              </p>

              <div className="quantity-controls">

                <button onClick={() => handleDecrement(item)}>
                  −
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => handleIncrement(item)}>
                  +
                </button>

              </div>

              <button
                className="remove-btn"
                onClick={() => handleRemove(item)}
              >
                Remove
              </button>

            </div>
          </div>

        ))}

      </div>

      {/* Bill Details */}

      <div className="cart-summary">

        <h2>Bill Details</h2>

        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>

        <p>Delivery Charge: ₹{deliveryCharge}</p>

        <h2>Grand Total: ₹{grandTotal.toFixed(2)}</h2>

        <button
          className="clear-btn"
          onClick={handleClearCart}
        >
          Clear Cart
        </button>

        <button
          className="order-btn"
          onClick={handleOrder}
        >
          Place Order
        </button>

      </div>

      {/* UPI Payment QR Code */}

      <div className="payment-section">

        <h2>💳 UPI Payment</h2>

        <h3>
          Scan QR Code to Pay ₹{grandTotal.toFixed(2)}
        </h3>

        <div className="qr-container">

          <QRCode
            value={`upi://pay?pa=9014990824@ibl&pn=LokeshStore&am=${grandTotal.toFixed(2)}&cu=INR`}
            size={200}
          />

        </div>

        <p>UPI ID: 9014990824@ibl</p>

        <p>Scan using Google Pay, PhonePe or Paytm.</p>

      </div>

    </div>
  );
}

export default Cart;
