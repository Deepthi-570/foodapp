
import React from "react";
import "./Order.css";

function Order() {
  const orders = [
    {
      id: 1,
      name: "Veg Biryani",
      restaurant: "Paradise Restaurant",
      price: 220,
      date: "15 Dec 2026",
      status: "Delivered",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400"
    },
    {
      id: 2,
      name: "Chicken Biryani",
      restaurant: "Bawarchi Restaurant",
      price: 280,
      date: "14 Dec 2026",
      status: "Delivered",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400"
    },
    {
      id: 3,
      name: "Pizza",
      restaurant: "Domino's Pizza",
      price: 350,
      date: "12 Dec 2026",
      status: "On the way",
      image: "https://images.unsplash.com/photo- pizza"
    },
    {
      id: 4,
      name: "Chocolate Cake",
      restaurant: "Sweet Magic",
      price: 180,
      date: "10 Dec 2026",
      status: "Delivered",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
    }
  ];

  return (
    <div className="orders-page">

      <div className="orders-header">
        <h1>My Orders</h1>
        <p>Track your orders and enjoy your favourite food again!</p>
      </div>

      <div className="orders-container">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>

            <img
              src={order.image}
              alt={order.name}
              className="order-image"
            />

            <div className="order-details">
              <h2>{order.name}</h2>
              <p className="restaurant-name">{order.restaurant}</p>
              <p>Order ID: #{order.id}2026</p>
              <p>Ordered on: {order.date}</p>
              <h3>₹{order.price}</h3>
            </div>

            <div className="order-actions">
              <span className={
                order.status === "Delivered"
                  ? "delivered"
                  : "on-the-way"
              }>
                ● {order.status}
              </span>

              <button onClick={() => alert("Added to cart!")}>
                Reorder
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Order;
