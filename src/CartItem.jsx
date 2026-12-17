import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

function parsePrice(cost) {
  if (typeof cost === 'number') return cost;
  return parseFloat(String(cost).replace(/[^0-9.]/g, '')) || 0;
}

function CartItem({ onContinueShopping }) {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const calculateTotalAmount = () => {
    return cart
      .reduce((total, item) => total + parsePrice(item.cost) * item.quantity, 0)
      .toFixed(2);
  };

  const calculateTotalCost = (item) => {
    return (parsePrice(item.cost) * item.quantity).toFixed(2);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleContinueShopping = (e) => {
    if (onContinueShopping) {
      onContinueShopping(e);
    }
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckoutShopping = () => {
    setCheckoutNotice(true);
  };

  return (
    <main className="cart-container">
      <div className="cart-summary-header">
        <h1>Your Shopping Cart</h1>
        <p className="total-cart-amount">
          Total Cart Amount: <span>${calculateTotalAmount()}</span>
        </p>
        <p className="total-cart-items">Total Plants: {totalItems}</p>
      </div>

      {checkoutNotice && (
        <div className="checkout-notice" role="status">
          <strong>Coming Soon:</strong> Checkout functionality will be available
          for future reference!
        </div>
      )}

      {cart.length === 0 ? (
        <div className="empty-cart-box">
          <p>Your shopping cart is currently empty.</p>
          <button
            type="button"
            className="get-started-button1"
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.name}>
                <img
                  className="cart-item-image"
                  src={item.image}
                  alt={item.name}
                />
                <div className="cart-item-details">
                  <h2 className="cart-item-name">{item.name}</h2>
                  <p className="cart-item-cost">Unit Price: {item.cost}</p>
                  <div className="cart-item-quantity">
                    <button
                      type="button"
                      className="cart-item-button cart-item-button-dec"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>
                    <span className="cart-item-quantity-value">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="cart-item-button cart-item-button-inc"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-total">
                    Subtotal: ${calculateTotalCost(item)}
                  </p>
                  <button
                    type="button"
                    className="cart-item-delete"
                    onClick={() => handleRemove(item)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="continue_shopping_btn">
            <button
              type="button"
              className="get-started-button1"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
            <button
              type="button"
              className="get-started-button1 checkout-button"
              onClick={handleCheckoutShopping}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default CartItem;
