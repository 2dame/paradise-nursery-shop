// Wishlist page component

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { addToCart } from '../redux/cartSlice';
import { toggleWishlistItem, clearWishlist, selectWishlistItems, selectIsOnWishlist } from '../redux/wishlistSlice';
import './WishlistPage.css';

function WishlistPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">❤️</div>
        <h1>Your Wishlist</h1>
        <p>You haven't added any plants to your wishlist yet.</p>
        <Link to="/products">
          <button className="btn btn-primary btn-lg">Find Your Favorites</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container py-4">
        <div className="wishlist-header">
          <h1>Your Wishlist</h1>
          <button
            className="btn btn-secondary"
            onClick={() => dispatch(clearWishlist())}
          >
            Clear Wishlist
          </button>
        </div>

        <div className="products-grid grid-4">
          {items.map((product) => {
            const ProductCardWithWishlist = () => {
              const isOnWishlist = useSelector(state => selectIsOnWishlist(state, product.id));
              return (
                <ProductCard
                  product={product}
                  onAdd={(p) => dispatch(addToCart(p))}
                  onToggleWishlist={(p) => dispatch(toggleWishlistItem(p))}
                  isOnWishlist={isOnWishlist}
                />
              );
            };
            return <ProductCardWithWishlist key={product.id} />;
          })}
        </div>
      </div>
    </div>
  );
}

export default WishlistPage;

