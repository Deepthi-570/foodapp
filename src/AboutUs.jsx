import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-page">

      {/* Header */}
      <div className="about-header">
        
      </div>

      {/* About Section */}
      <section className="about-section">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800"
            alt="Delicious food"
          />
        </div>

        <div className="about-content">
          <h2>About Us</h2>
          <p>
            Welcome to Zomato! We make ordering delicious food
            easy and convenient. Discover your favorite restaurants,
            explore different cuisines and enjoy tasty meals at home.
          </p>

          <p>
            Our goal is to connect customers with restaurants
            and provide a wonderful food delivery experience.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>
            To deliver happiness through delicious food
            and excellent customer service.
          </p>
        </div>

        <div className="mission-card">
          <h2>Our Vision</h2>
          <p>
            To make food ordering simple, fast and enjoyable
            for everyone.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="choose-section">
        <h2>Why Choose Zomato?</h2>

        <div className="choose-container">
          <div className="choose-card">
            <h3>🍕 Quality Food</h3>
            <p>Enjoy delicious food from different restaurants.</p>
          </div>

          <div className="choose-card">
            <h3>🚚 Fast Delivery</h3>
            <p>Get your favorite food delivered to your doorstep.</p>
          </div>

          <div className="choose-card">
            <h3>💰 Best Prices</h3>
            <p>Explore different food options at affordable prices.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section">
        <h2>Contact Us</h2>
        <p>Email: support@zomato.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Thank you for choosing Zomato!</p>
      </section>

    </div>
  );
}

export default AboutUs;