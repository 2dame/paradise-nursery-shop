// Product data for Paradise Nursery

export const products = [
  {
    id: 'lavender',
    name: 'Lavender',
    category: 'aromatic',
    priceCents: 1500,
    image: '/images/lavender.jpg',
    description: 'Calming scent. Great for sachets and teas.'
  },
  {
    id: 'rosemary',
    name: 'Rosemary',
    category: 'aromatic',
    priceCents: 1299,
    image: '/images/rosemary.jpg',
    description: 'Fragrant herb ideal for roasts and breads.'
  },
  {
    id: 'mint',
    name: 'Mint',
    category: 'aromatic',
    priceCents: 999,
    image: '/images/mint.jpg',
    description: 'Refreshing herb perfect for teas and desserts.'
  },
  {
    id: 'jasmine',
    name: 'Jasmine',
    category: 'aromatic',
    priceCents: 1899,
    image: '/images/jasmine.jpg',
    description: 'Sweet fragrance ideal for evening gardens.'
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    category: 'medicinal',
    priceCents: 1799,
    image: '/images/aloe-vera.jpg',
    description: 'Soothes minor burns and skin irritation.'
  },
  {
    id: 'tulsi',
    name: 'Tulsi (Holy Basil)',
    category: 'medicinal',
    priceCents: 1399,
    image: '/images/tulsi.jpg',
    description: 'A sacred herb used in calming teas.'
  },
  {
    id: 'echinacea',
    name: 'Echinacea',
    category: 'medicinal',
    priceCents: 1599,
    image: '/images/echinacea.jpg',
    description: 'Boosts immunity and fights colds naturally.'
  },
  {
    id: 'chamomile',
    name: 'Chamomile',
    category: 'medicinal',
    priceCents: 1199,
    image: '/images/chamomile.jpg',
    description: 'Gentle flower for relaxing herbal teas.'
  },
  {
    id: 'calendula',
    name: 'Calendula',
    category: 'medicinal',
    priceCents: 1299,
    image: '/images/calendula.jpg',
    description: 'Healing flower for skin care and salves.'
  }
];

export const formatUSD = (cents) => {
  return (cents / 100).toLocaleString('en-US', { 
    style: 'currency', 
    currency: 'USD' 
  });
};

