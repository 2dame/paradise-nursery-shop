// Navigation bar component

import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../redux/cartSlice';
import { selectWishlistCount } from '../redux/wishlistSlice';
import './Navbar.css';

function Navbar() {
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistCount);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <span className="navbar-icon">🌿</span>
            <span>Paradise Nursery</span>
          </Link>
          
          <div className="navbar-links">
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              Home
            </NavLink>
            <NavLink 
              to="/products" 
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              Products
            </NavLink>
            
            <NavLink 
              to="/wishlist" 
              className="nav-icon-link"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <span className="icon">❤️</span>
              {wishlistCount > 0 && (
                <span className="badge badge-wishlist">{wishlistCount}</span>
              )}
            </NavLink>
            
            <NavLink 
              to="/cart" 
              className="nav-icon-link"
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <span className="icon">🛒</span>
              {cartCount > 0 && (
                <span className="badge badge-cart">{cartCount}</span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

