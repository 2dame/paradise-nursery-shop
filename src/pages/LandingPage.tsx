import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import heroImg from '@/assets/hero-plants.jpg';
import { Leaf, Heart, ShoppingBag } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImg} 
            alt="Beautiful botanical garden" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/60" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 mb-6 text-primary">
            <Leaf className="h-12 w-12" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to Paradise Nursery
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover aromatic and medicinal plants that bring nature's healing power to your home
          </p>
          <Link to="/products">
            <Button size="lg" className="text-lg px-8 py-6 gap-2">
              <ShoppingBag className="h-5 w-5" />
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Aromatic Plants</h3>
              <p className="text-muted-foreground">
                Fragrant herbs that add natural scent to your space
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-4">
                <Heart className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Medicinal Herbs</h3>
              <p className="text-muted-foreground">
                Natural remedies from traditional healing plants
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <ShoppingBag className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Shopping</h3>
              <p className="text-muted-foreground">
                Browse, wishlist, and checkout with ease
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
