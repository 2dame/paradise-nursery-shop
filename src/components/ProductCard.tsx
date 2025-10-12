import { memo } from 'react';
import { Product } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart } from 'lucide-react';
import { formatUSD } from '@/data/products';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  onToggleWishlist?: (product: Product) => void;
  isOnWishlist?: boolean;
}

const ProductCard = memo(function ProductCard({ 
  product, 
  onAdd, 
  onToggleWishlist, 
  isOnWishlist = false 
}: ProductCardProps) {
  return (
    <article className="product-card-hover group bg-card rounded-lg overflow-hidden border">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        {onToggleWishlist && (
          <button
            onClick={() => onToggleWishlist(product)}
            className="absolute top-2 right-2 p-2 bg-white/90 rounded-full shadow-md btn-wishlist"
            aria-label={isOnWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <Heart 
              className={`h-4 w-4 ${isOnWishlist ? 'fill-[hsl(var(--wishlist))] text-[hsl(var(--wishlist))]' : 'text-muted-foreground'}`} 
            />
          </button>
        )}
      </div>
      
      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold mb-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            {formatUSD(product.priceCents)}
          </span>
          <Button 
            onClick={() => onAdd(product)}
            size="sm"
            className="gap-1"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </article>
  );
});

export default ProductCard;
