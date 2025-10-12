import { useLocation, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export default function ConfirmPage() {
  const { state } = useLocation();
  const orderId = (state?.orderId || 'UNKNOWN').replace(/[<>]/g, '');
  const total = Number(state?.orderTotal || 0);

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
      <CheckCircle2 className="h-24 w-24 mx-auto mb-6 text-[hsl(var(--success))]" />
      
      <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
      
      <div className="bg-card border rounded-lg p-6 mb-8 text-left">
        <p className="text-muted-foreground mb-2">Order ID:</p>
        <p className="font-mono text-sm mb-4 break-all">{orderId}</p>
        
        <p className="text-muted-foreground mb-2">Total Paid:</p>
        <p className="text-2xl font-bold text-primary">${total.toFixed(2)}</p>
      </div>

      <p className="text-muted-foreground mb-8">
        Thank you for your purchase! Your plants will be shipped within 2-3 business days.
      </p>

      <div className="flex gap-4 justify-center flex-wrap">
        <Link to="/">
          <Button variant="outline" size="lg">
            Return Home
          </Button>
        </Link>
        <Link to="/products">
          <Button size="lg">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
}
