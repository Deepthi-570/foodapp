
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./NonVeg.css";

function NonVeg() {

  const dispatch = useDispatch();

  const nonVegItems = [
    { id: "nonveg-1", name: "Chicken Biryani", price: 220, rating: 4.7, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: "nonveg-2", name: "Chicken Curry", price: 200, rating: 4.5, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: "nonveg-3", name: "Chicken 65", price: 180, rating: 4.4, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500" },
    { id: "nonveg-4", name: "Butter Chicken", price: 250, rating: 4.8, image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500" },
    { id: "nonveg-5", name: "Chicken Tikka", price: 230, rating: 4.6, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: "nonveg-6", name: "Mutton Biryani", price: 300, rating: 4.7, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: "nonveg-7", name: "Fish Fry", price: 220, rating: 4.3, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: "nonveg-8", name: "Prawns Curry", price: 280, rating: 4.5, image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500" },
    { id: "nonveg-9", name: "Egg Biryani", price: 160, rating: 4.2, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
    { id: "nonveg-10", name: "Chicken Fried Rice", price: 180, rating: 4.3, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: "nonveg-11", name: "Chicken Noodles", price: 170, rating: 4.2, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: "nonveg-12", name: "Tandoori Chicken", price: 280, rating: 4.7, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: "nonveg-13", name: "Mutton Curry", price: 290, rating: 4.6, image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500" },
    { id: "nonveg-14", name: "Fish Biryani", price: 240, rating: 4.4, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: "nonveg-15", name: "Chicken Burger", price: 150, rating: 4.2, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500" },
    { id: "nonveg-16", name: "Chicken Shawarma", price: 140, rating: 4.4, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" },
    { id: "nonveg-17", name: "Egg Curry", price: 130, rating: 4.1, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: "nonveg-18", name: "Prawn Fry", price: 260, rating: 4.5, image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500" },
    { id: "nonveg-19", name: "Chicken Lollipop", price: 190, rating: 4.5, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500" },
    { id: "nonveg-20", name: "Chicken Kebab", price: 210, rating: 4.4, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));

    toast.success(item.name + " added to cart successfully!");
  };

  return (
    <div className="nonveg-page">

      <p className="nonveg-subtitle">
        
      </p>

      <div className="nonveg-container">

        {nonVegItems.map((item) => (
          <div className="nonveg-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="nonveg-details">

              <h3>{item.name}</h3>

              <p className="nonveg-rating">
                ⭐ {item.rating}
              </p>

              <p className="nonveg-price">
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

export default NonVeg;
