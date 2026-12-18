
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Veg.css";

function Veg() {

  const dispatch = useDispatch();

  const vegItems = [
    { id: "veg-1", name: "Fresh Tomato", price: 30, rating: 4.5, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500" },
    { id: "veg-2", name: "Fresh Potato", price: 25, rating: 4.4, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500" },
    { id: "veg-3", name: "Fresh Carrot", price: 40, rating: 4.6, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500" },
    { id: "veg-4", name: "Red Onion", price: 35, rating: 4.5, image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500" },
    { id: "veg-5", name: "Green Capsicum", price: 45, rating: 4.3, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500" },
    { id: "veg-6", name: "Fresh Broccoli", price: 60, rating: 4.7, image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500" },
    { id: "veg-7", name: "Cauliflower", price: 40, rating: 4.4, image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500" },
    { id: "veg-8", name: "Fresh Cucumber", price: 30, rating: 4.2, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500" },
    { id: "veg-9", name: "Green Beans", price: 50, rating: 4.5, image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=500" },
    { id: "veg-10", name: "Fresh Spinach", price: 25, rating: 4.6, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500" },
    { id: "veg-11", name: "Brinjal", price: 35, rating: 4.3, image: "https://images.unsplash.com/photo-1659261200824-c5e8d2f7b0f1?w=500" },
    { id: "veg-12", name: "Green Peas", price: 55, rating: 4.5, image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=500" },
    { id: "veg-13", name: "Fresh Radish", price: 30, rating: 4.2, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500" },
    { id: "veg-14", name: "Sweet Corn", price: 45, rating: 4.6, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500" },
    { id: "veg-15", name: "Red Beetroot", price: 40, rating: 4.4, image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=500" },
    { id: "veg-16", name: "Fresh Pumpkin", price: 35, rating: 4.3, image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500" },
    { id: "veg-17", name: "Lady Finger", price: 40, rating: 4.5, image: "https://images.unsplash.com/photo-1634024477862-3a1a9a8a4a4d?w=500" },
    { id: "veg-18", name: "Green Cabbage", price: 30, rating: 4.4, image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500" },
    { id: "veg-19", name: "Bitter Gourd", price: 35, rating: 4.2, image: "https://images.unsplash.com/photo-1604339434186-3e27f7e5c2d0?w=500" },
    { id: "veg-20", name: "Fresh Garlic", price: 50, rating: 4.6, image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(item.name + " added to cart successfully!");
  };

  return (
    <div className="veg-page">

      <div className="veg-heading">
        <h1>Fresh Vegetables</h1>
        <p>Shop fresh and healthy vegetables at the best prices!</p>
      </div>

      <div className="veg-container">

        {vegItems.map((item) => (
          <div className="veg-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="veg-details">

              <h3>{item.name}</h3>

              <p className="veg-rating">
                ⭐ {item.rating}
              </p>

              <p className="veg-price">
                ₹{item.price}
              </p>

              <button onClick={() => handleAddToCart(item)}>
                Add to Cart
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Veg;
