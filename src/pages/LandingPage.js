// Landing page component

import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-image">
          <img src="/images/hero-plants.jpg" alt="Beautiful botanical garden" />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content container">
          <div className="hero-icon">🌿</div>
          <h1 className="hero-title">Welcome to Paradise Nursery</h1>
          <p className="hero-subtitle">
            Discover aromatic and medicinal plants that bring nature's healing power to your home
          </p>
          <Link to="/products">
            <button className="btn btn-primary btn-lg">
              <span>🛒</span>
              <span>Shop Now</span>
            </button>
          </Link>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌸</div>
              <h3>Aromatic Plants</h3>
              <p>Fragrant herbs that add natural scent to your space</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💚</div>
              <h3>Medicinal Herbs</h3>
              <p>Natural remedies from traditional healing plants</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Easy Shopping</h3>
              <p>Browse, wishlist, and checkout with ease</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;

