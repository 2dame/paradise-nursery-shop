import { useMemo, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '@/components/ProductCard';
import FilterBar from '@/components/FilterBar';
import useDebounce from '@/hooks/useDebounce';
import { addToCart } from '@/redux/cartSlice';
import { products } from '@/data/products';
import { makeSelectIsOnWishlist } from '@/redux/wishlistSlice';
import { toggleWishlistItem } from '@/redux/wishlistSlice';
import { toNumber } from '@/utils/helpers';
import { Button } from '@/components/ui/button';
import { RootState } from '@/redux/store';

export default function ProductsPage() {
  const dispatch = useDispatch();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const debouncedQuery = useDebounce(query, 300);
  
  const onAdd = useCallback((p: any) => dispatch(addToCart(p)), [dispatch]);
  const onToggle = useCallback((p: any) => dispatch(toggleWishlistItem(p)), [dispatch]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const min = toNumber(minPrice);
    const max = toNumber(maxPrice);

    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (q) {
        const hay = (p.name + ' ' + (p.description || '')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      const dollars = p.priceCents / 100;
      if (min !== null && dollars < min) return false;
      if (max !== null && dollars > max) return false;
      return true;
    });
  }, [debouncedQuery, category, minPrice, maxPrice]);

  const clearAll = useCallback(() => {
    setQuery('');
    setCategory('all');
    setMinPrice('');
    setMaxPrice('');
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Our Plants</h1>

      <FilterBar
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        resultCount={filtered.length}
      />

      {filtered.length === 0 ? (
        <div className="bg-card border rounded-lg p-12 text-center">
          <p className="text-lg font-semibold mb-2">No plants found</p>
          <p className="text-muted-foreground mb-4">
            Try clearing filters or searching a different term.
          </p>
          <Button onClick={clearAll}>Clear filters</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => {
            const selector = makeSelectIsOnWishlist(p.id);
            const isOnWishlist = useSelector((state: RootState) => selector(state));
            
            return (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={onAdd}
                onToggleWishlist={onToggle}
                isOnWishlist={isOnWishlist}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
