// Products page component

import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { addToCart } from '../redux/cartSlice';
import { toggleWishlistItem, selectIsOnWishlist } from '../redux/wishlistSlice';
import { products } from '../data';
import './ProductsPage.css';

function ProductsPage() {
  const dispatch = useDispatch();
  const [category, setCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
  }, [category]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleToggleWishlist = (product) => {
    dispatch(toggleWishlistItem(product));
  };

  return (
    <div className="products-page">
      <div className="container py-4">
        <h1>Our Plants</h1>

        <div className="filter-bar">
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${category === 'all' ? 'active' : ''}`}
              onClick={() => setCategory('all')}
            >
              All Plants ({products.length})
            </button>
            <button 
              className={`filter-btn ${category === 'aromatic' ? 'active' : ''}`}
              onClick={() => setCategory('aromatic')}
            >
              Aromatic ({products.filter(p => p.category === 'aromatic').length})
            </button>
            <button 
              className={`filter-btn ${category === 'medicinal' ? 'active' : ''}`}
              onClick={() => setCategory('medicinal')}
            >
              Medicinal ({products.filter(p => p.category === 'medicinal').length})
            </button>
          </div>
          <div className="result-count">
            Showing {filteredProducts.length} plant{filteredProducts.length !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="products-grid grid-4">
          {filteredProducts.map((product) => {
            const ProductCardWithWishlist = () => {
              const isOnWishlist = useSelector(state => selectIsOnWishlist(state, product.id));
              return (
                <ProductCard
                  product={product}
                  onAdd={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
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

export default ProductsPage;

