import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '@/components/ProductCard';
import { addToCart } from '@/redux/cartSlice';
import { toggleWishlistItem, clearWishlist, selectWishlistItemsArray, makeSelectIsOnWishlist } from '@/redux/wishlistSlice';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { RootState } from '@/redux/store';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItemsArray);
  
  const onAdd = useCallback((p: any) => dispatch(addToCart(p)), [dispatch]);
  const onToggle = useCallback((p: any) => dispatch(toggleWishlistItem(p)), [dispatch]);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Heart className="h-24 w-24 mx-auto mb-6 text-muted-foreground" />
        <h1 className="text-3xl font-bold mb-4">Your Wishlist</h1>
        <p className="text-muted-foreground mb-8">
          You haven't added any plants to your wishlist yet.
        </p>
        <Link to="/products">
          <Button size="lg">Find Your Favorites</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Your Wishlist</h1>
        <Button
          variant="outline"
          onClick={() => dispatch(clearWishlist())}
        >
          Clear Wishlist
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((p) => {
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
    </div>
  );
}
