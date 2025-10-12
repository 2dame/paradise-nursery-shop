import { useState, FormEvent } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectCartItemsArray, selectCartSubtotalCents, clearCart } from '@/redux/cartSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatUSD } from '@/data/products';
import { generateUUID, sanitizeInput, luhnCheck } from '@/utils/helpers';
import { ArrowLeft } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  address: string;
  card: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  address?: string;
  card?: string;
}

export default function CheckoutPage() {
  const items = useSelector(selectCartItemsArray);
  const totalCents = useSelector(selectCartSubtotalCents);
  const total = totalCents / 100;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    address: '',
    card: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const f: FormData = {
      name: sanitizeInput(formData.name, 'name'),
      email: sanitizeInput(formData.email, 'email'),
      address: sanitizeInput(formData.address, 'address'),
      card: sanitizeInput(formData.card, 'card')
    };
    setFormData(f);

    const e: FormErrors = {};
    if (!f.name.trim()) e.name = 'Name required';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Valid email required';
    if (!f.address.trim()) e.address = 'Address required';
    if (!/^[0-9]{13,19}$/.test(f.card) || !luhnCheck(f.card))
      e.card = 'Invalid card number (simulation)';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setSubmitting(true);
    setTimeout(() => {
      dispatch(clearCart());
      navigate('/confirmation', {
        state: { orderId: generateUUID(), orderTotal: total }
      });
    }, 800);
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Checkout</h1>
        <p className="text-muted-foreground mb-8">Your cart is empty.</p>
        <Link to="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  const tax = +(total * 0.08).toFixed(2);
  const grand = (total + tax).toFixed(2);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Cart
      </Link>

      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <form onSubmit={onSubmit} noValidate>
            <fieldset disabled={submitting} className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={errors.name ? 'border-destructive' : ''}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="text-sm text-destructive mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={errors.email ? 'border-destructive' : ''}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="text-sm text-destructive mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="address">Shipping Address</Label>
                <Input
                  id="address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={errors.address ? 'border-destructive' : ''}
                  aria-invalid={!!errors.address}
                />
                {errors.address && (
                  <p className="text-sm text-destructive mt-1">{errors.address}</p>
                )}
              </div>

              <div>
                <Label htmlFor="card">Card Number (simulation)</Label>
                <Input
                  id="card"
                  name="card"
                  type="tel"
                  value={formData.card}
                  onChange={(e) => setFormData({ ...formData, card: e.target.value })}
                  placeholder="4532015112830366"
                  className={errors.card ? 'border-destructive' : ''}
                  aria-invalid={!!errors.card}
                />
                {errors.card && (
                  <p className="text-sm text-destructive mt-1">{errors.card}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Use test card: 4532015112830366
                </p>
              </div>

              <Button
                type="submit"
                className="w-full mt-6"
                size="lg"
                disabled={submitting}
              >
                {submitting ? 'Processing...' : 'Place Order'}
              </Button>
            </fieldset>
          </form>
        </div>

        <div>
          <div className="bg-card border rounded-lg p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>{formatUSD(item.priceCents * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span className="text-primary">${grand}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
