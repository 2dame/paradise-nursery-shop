// Order confirmation page component

import React from 'react';
import { Link } from 'react-router-dom';
import './ConfirmPage.css';

function ConfirmPage() {
  return (
    <div className="confirm-page">
      <div className="container">
        <div className="confirm-card card">
          <div className="success-icon">✅</div>
          <h1>Order Confirmed!</h1>
          <p className="confirm-message">
            Thank you for your purchase! Your order has been successfully placed.
            We'll send you a confirmation email with tracking information shortly.
          </p>
          <div className="confirm-actions">
            <Link to="/products">
              <button className="btn btn-primary btn-lg">Continue Shopping</button>
            </Link>
            <Link to="/">
              <button className="btn btn-secondary btn-lg">Back to Home</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmPage;

