import lavenderImg from '@/assets/lavender.jpg';
import rosemaryImg from '@/assets/rosemary.jpg';
import aloeVeraImg from '@/assets/aloe-vera.jpg';
import tulsiImg from '@/assets/tulsi.jpg';

export interface Product {
  id: string;
  name: string;
  category: 'aromatic' | 'medicinal';
  priceCents: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 'lavender',
    name: 'Lavender',
    category: 'aromatic',
    priceCents: 1500,
    image: lavenderImg,
    description: 'Calming scent. Great for sachets and teas.'
  },
  {
    id: 'rosemary',
    name: 'Rosemary',
    category: 'aromatic',
    priceCents: 1299,
    image: rosemaryImg,
    description: 'Fragrant herb ideal for roasts and breads.'
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    category: 'medicinal',
    priceCents: 1799,
    image: aloeVeraImg,
    description: 'Soothes minor burns and skin irritation.'
  },
  {
    id: 'tulsi',
    name: 'Tulsi (Holy Basil)',
    category: 'medicinal',
    priceCents: 1399,
    image: tulsiImg,
    description: 'A sacred herb used in calming teas.'
  }
];

export const formatUSD = (cents: number) => 
  (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
