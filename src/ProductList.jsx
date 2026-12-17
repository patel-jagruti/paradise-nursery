import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const PLANTS_ARRAY = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: '/plants/snake-plant.svg',
        description: 'Produces oxygen at night, improving indoor air quality.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: '/plants/spider-plant.svg',
        description: 'Filters formaldehyde and xylene from the air effortlessly.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image: '/plants/peace-lily.svg',
        description: 'Removes mold spores and purifies indoor living spaces.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image: '/plants/boston-fern.svg',
        description: 'Natural humidifier that absorbs airborne toxins.',
        cost: '$20',
      },
      {
        name: 'Rubber Plant',
        image: '/plants/rubber-plant.svg',
        description: 'Glossy dark leaves that trap and break down pollutants.',
        cost: '$24',
      },
      {
        name: 'Aloe Vera',
        image: '/plants/aloe-vera.svg',
        description: 'Soothing medicinal gel and effective air purification.',
        cost: '$14',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: '/plants/lavender.svg',
        description: 'Calming floral scent ideal for relaxation and aromatherapy.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: '/plants/jasmine.svg',
        description: 'Sweet evening fragrance that promotes restful sleep.',
        cost: '$18',
      },
      {
        name: 'Rosemary',
        image: '/plants/rosemary.svg',
        description: 'Invigorating pine-like aroma popular for indoor kitchens.',
        cost: '$15',
      },
      {
        name: 'Mint',
        image: '/plants/mint.svg',
        description: 'Crisp, refreshing leaves great for teas and culinary use.',
        cost: '$12',
      },
      {
        name: 'Lemon Balm',
        image: '/plants/lemon-balm.svg',
        description: 'Bright citrusy scent known to uplift mood and reduce stress.',
        cost: '$14',
      },
      {
        name: 'Gardenia',
        image: '/plants/gardenia.svg',
        description: 'Creamy white blooms with a rich, enchanting perfume.',
        cost: '$26',
      },
    ],
  },
  {
    category: 'Low Maintenance & Succulents',
    plants: [
      {
        name: 'ZZ Plant',
        image: '/plants/zz-plant.svg',
        description: 'Thrives in low light and requires minimal watering.',
        cost: '$25',
      },
      {
        name: 'Jade Plant',
        image: '/plants/jade-plant.svg',
        description: 'Long-lived lucky succulent with thick, glossy foliage.',
        cost: '$16',
      },
      {
        name: 'Echeveria',
        image: '/plants/echeveria.svg',
        description: 'Compact rosette succulent ideal for sunny windowsills.',
        cost: '$11',
      },
      {
        name: 'Pothos',
        image: '/plants/pothos.svg',
        description: 'Fast-growing trailing vine that flourishes in any room.',
        cost: '$15',
      },
      {
        name: 'Cast Iron Plant',
        image: '/plants/cast-iron-plant.svg',
        description: 'Resilient deep-green foliage built for shaded corners.',
        cost: '$22',
      },
      {
        name: 'Haworthia',
        image: '/plants/haworthia.svg',
        description: 'Striped miniature succulent perfect for desks and shelves.',
        cost: '$13',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isAddedToCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="shop-page">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="navbar-brand" onClick={handleHomeClick}>
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22V12" strokeLinecap="round" />
              <path d="M12 12C12 7 7 3 2 3C2 8 6 12 12 12Z" fill="currentColor" fillOpacity="0.2" />
              <path d="M12 14C12 9 17 5 22 5C22 10 18 14 12 14Z" fill="currentColor" fillOpacity="0.2" />
            </svg>
          </span>
          <div className="brand-text">
            <span className="brand-name">Paradise Nursery</span>
            <span className="brand-tagline">Where Green Meets Serenity</span>
          </div>
        </a>

        <div className="navbar-links">
          <a href="#home" className="nav-link" onClick={handleHomeClick}>
            Home
          </a>
          <a
            href="#plants"
            className={`nav-link ${!showCart ? 'active' : ''}`}
            onClick={handlePlantsClick}
          >
            Plants
          </a>
          <a
            href="#cart"
            className={`nav-link cart-link ${showCart ? 'active' : ''}`}
            onClick={handleCartClick}
            aria-label={`Shopping Cart with ${totalCartQuantity} items`}
          >
            <svg
              className="cart-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1.5" />
              <circle cx="19" cy="21" r="1.5" />
              <path d="M2 3h3l2.4 11.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.5L22 7H6" />
            </svg>
            <span className="cart-label">Cart</span>
            <span className="cart-quantity-badge" data-testid="cart-count">
              {totalCartQuantity}
            </span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <main className="product-grid-wrapper">
          <header className="catalog-header">
            <h1>Our Houseplant Collection</h1>
            <p>
              Explore healthy, nursery-grown plants thoughtfully grouped for your
              home and workspace.
            </p>
          </header>

          {PLANTS_ARRAY.map((group) => (
            <section key={group.category} className="category-section">
              <div className="category-heading-wrap">
                <h2 className="category-heading">{group.category}</h2>
              </div>

              <div className="product-list">
                {group.plants.map((plant) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <article key={plant.name} className="product-card">
                      <div className="product-image-wrap">
                        <img
                          className="product-image"
                          src={plant.image}
                          alt={plant.name}
                        />
                      </div>
                      <div className="product-body">
                        <h3 className="product-title">{plant.name}</h3>
                        <p className="product-cost">{plant.cost}</p>
                        <p className="product-description">{plant.description}</p>
                        <button
                          type="button"
                          className={`product-button ${added ? 'added-to-cart' : ''}`}
                          disabled={added}
                          onClick={() => handleAddToCart(plant)}
                        >
                          {added ? 'Added to Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
