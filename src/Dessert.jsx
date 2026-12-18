
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Dessert.css";

const desserts = [
  { id: "dessert-1", name: "Chocolate Cake", price: 180, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600" },
  { id: "dessert-2", name: "Chocolate Brownie", price: 120, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600" },
  { id: "dessert-3", name: "Red Velvet Cake", price: 200, image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600" },
  { id: "dessert-4", name: "Gulab Jamun", price: 80, image: "https://images.unsplash.com/photo-1666190092159-4c3b4b5a7c1e?w=600" },
  { id: "dessert-5", name: "Rasmalai", price: 100, image: "https://images.unsplash.com/photo-1601303516534-0a2c2c2c2c2c?w=600" },
  { id: "dessert-6", name: "Vanilla Ice Cream", price: 90, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600" },
  { id: "dessert-7", name: "Chocolate Ice Cream", price: 110, image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=600" },
  { id: "dessert-8", name: "Strawberry Cake", price: 190, image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600" },
  { id: "dessert-9", name: "Donuts", price: 100, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600" },
  { id: "dessert-10", name: "Cupcake", price: 90, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600" },
  { id: "dessert-11", name: "Cheesecake", price: 220, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600" },
  { id: "dessert-12", name: "Waffles", price: 150, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600" },
  { id: "dessert-13", name: "Pancakes", price: 140, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600" },
  { id: "dessert-14", name: "Fruit Salad", price: 100, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600" },
  { id: "dessert-15", name: "Tiramisu", price: 230, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600" },
  { id: "dessert-16", name: "Macarons", price: 160, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600" },
  { id: "dessert-17", name: "Churros", price: 130, image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=600" },
  { id: "dessert-18", name: "Apple Pie", price: 170, image: "https://images.unsplash.com/photo-1562007908-17c67e878c6a?w=600" },
  { id: "dessert-19", name: "Mango Mousse", price: 140, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600" },
  { id: "dessert-20", name: "Ice Cream Sundae", price: 180, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600" },
];

function Dessert() {

  const dispatch = useDispatch();

  // Add Dessert to Main Cart
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));

    toast.success(item.name + " added to cart successflly!");
  };

  return (
    <div className="dessert-page">

    
      {/* Dessert Items */}
      <div className="dessert-grid">

        {desserts.map((item) => (

          <div className="dessert-card" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
            />

            <div className="dessert-info">

              <h3>{item.name}</h3>

              <p className="dessert-price">
                ₹{item.price}
              </p>

              <button
                className="dessert-add-btn"
                onClick={() => handleAddToCart(item)}
              >
                Add to Cart 🛒
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dessert;
