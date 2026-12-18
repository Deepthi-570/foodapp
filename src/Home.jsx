import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">

      {/* Header */}
      <header className="header">
      
      </header>

      {/* Search Bar */}
      <div className="search">
        <input
          type="text"
          placeholder="Search for restaurants and food..."
        />
        <button>Search</button>
      </div>

      {/* Categories */}
      <h2>What's on your mind?</h2>

      <div className="categories">
        <div className="category">
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300" alt="Pizza" />
          <h3>Pizza</h3>
        </div>

        <div className="category">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300" alt="Burger" />
          <h3>Burger</h3>
        </div>

        <div className="category">
          <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300" alt="Biryani" />
          <h3>Biryani</h3>
        </div>

        <div className="category">
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300" alt="Food" />
          <h3>Fast Food</h3>
        </div>
      </div>

      {/* Restaurants */}
      <h2>Popular Restaurants</h2>

      <div className="restaurants">

        <div className="restaurant-card">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500" alt="Restaurant" />
          <h3>Spicy Kitchen</h3>
          <p>Indian • Biryani • Chinese</p>
          <span>⭐ 4.5 | 30-40 mins</span>
        </div>

        <div className="restaurant-card">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500" alt="Restaurant" />
          <h3>Food Paradise</h3>
          <p>Pizza • Burger • Fast Food</p>
          <span>⭐ 4.3 | 25-35 mins</span>
        </div>

        <div className="restaurant-card">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500" alt="Restaurant" />
          <h3>Tasty Treat</h3>
          <p>South Indian • North Indian</p>
          <span>⭐ 4.6 | 20-30 mins</span>
        </div>

      </div>

    </div>
  );
}

export default Home;