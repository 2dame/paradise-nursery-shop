export const toNumber = (val: string | number, fallback: number | null = null): number | null => {
  const num = parseFloat(val as string);
  return Number.isFinite(num) ? num : fallback;
};

export const sanitizeInput = (input: string, type: 'text' | 'email' | 'card' | 'name' | 'address' = 'text'): string => {
  if (typeof input !== 'string') return '';
  
  switch (type) {
    case 'email':
      return input.toLowerCase().trim().slice(0, 254);
    case 'card':
      return input.replace(/[\s-]/g, '').replace(/\D/g, '').slice(0, 19);
    case 'name':
    case 'address':
      return input.replace(/[<>]/g, '').trim().slice(0, 200);
    default:
      return input.trim().slice(0, 1000);
  }
};

// Luhn algorithm for card validation (simulation)
export const luhnCheck = (card: string): boolean => {
  const arr = card.split('').reverse().map(x => parseInt(x, 10));
  if (arr.some(n => Number.isNaN(n))) return false;
  
  const sum = arr.reduce((acc, val, i) => {
    if (i % 2) {
      const dbl = val * 2;
      return acc + (dbl > 9 ? dbl - 9 : dbl);
    }
    return acc + val;
  }, 0);
  
  return sum % 10 === 0;
};

export const generateUUID = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};
