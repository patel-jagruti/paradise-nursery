import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="background-image" aria-hidden="true" />
          <div className="landing-overlay">
            <div className="landing-content">
              <div className="hero-brand">
                <span className="hero-badge">Curated Indoor Greenery</span>
                <h1 className="hero-title">Welcome To Paradise Nursery</h1>
                <div className="hero-divider" />
                <p className="hero-subtitle">Where Green Meets Serenity</p>
                <button
                  type="button"
                  className="get-started-button"
                  onClick={handleGetStartedClick}
                >
                  Get Started
                </button>
              </div>
              <div className="hero-about-card">
                <AboutUs />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="product-list-container">
          <ProductList onHomeClick={handleHomeClick} />
        </div>
      )}
    </div>
  );
}

export default App;
