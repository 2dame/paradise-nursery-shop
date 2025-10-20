// Product card component

import React from 'react';
import { formatUSD } from '../data';
import './ProductCard.css';

function ProductCard({ product, onAdd, onToggleWishlist, isOnWishlist }) {
  const handleAddToCart = () => {
    onAdd(product);
  };

  const handleToggleWishlist = () => {
    if (onToggleWishlist) {
      onToggleWishlist(product);
    }
  };

  return (
    <article className="product-card card">
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
          loading="lazy"
        />
        {onToggleWishlist && (
          <button
            onClick={handleToggleWishlist}
            className={`wishlist-btn ${isOnWishlist ? 'active' : ''}`}
            aria-label={isOnWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            {isOnWishlist ? '❤️' : '🤍'}
          </button>
        )}
      </div>
      
      <div className="product-content">
        <div className="product-category">
          {product.category}
        </div>
        
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-footer">
          <span className="product-price">
            {formatUSD(product.priceCents)}
          </span>
          <button 
            onClick={handleAddToCart}
            className="btn btn-primary btn-sm"
            aria-label={`Add ${product.name} to cart`}
          >
            <span>🛒</span>
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

