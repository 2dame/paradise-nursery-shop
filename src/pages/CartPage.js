// Cart page component

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { 
  selectCartItems, 
  selectCartSubtotal,
  increment, 
  decrement, 
  removeFromCart,
  setQty 
} from '../redux/cartSlice';
import { formatUSD } from '../data';
import './CartPage.css';

function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <h1>Your Cart is Empty</h1>
        <p>Looks like you haven't found the perfect plant yet.</p>
        <Link to="/products">
          <button className="btn btn-primary btn-lg">Explore Our Plants</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container py-4">
        <h1>Shopping Cart</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="text-muted">{item.description}</p>
                  <p className="cart-item-price">{formatUSD(item.priceCents)}</p>
                </div>

                <div className="cart-item-actions">
                  <button
                    className="btn-icon btn-remove"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    aria-label={`Remove ${item.name}`}
                    title="Remove item"
                  >
                    🗑️
                  </button>

                  <div className="quantity-controls">
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(decrement(item.id))}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={item.qty}
                      onChange={(e) => dispatch(setQty({ id: item.id, qty: Number(e.target.value) }))}
                      className="qty-input"
                      min="0"
                      max="99"
                      aria-label={`${item.name} quantity`}
                    />
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(increment(item.id))}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="card">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span className="text-muted">Subtotal</span>
                <span className="summary-value">{formatUSD(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span className="text-muted">Shipping</span>
                <span className="summary-value text-muted">Calculated at checkout</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row summary-total">
                <span>Total</span>
                <span className="total-amount">{formatUSD(subtotal)}</span>
              </div>

              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%', marginTop: '1rem' }}
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;

