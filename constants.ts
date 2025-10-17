
import type { Product, Category, Testimonial, ValueProp } from './types';
import LeafIcon from './components/icons/LeafIcon';
import ShieldCheckIcon from './components/icons/ShieldCheckIcon';
import TruckIcon from './components/icons/TruckIcon';
import GlobeIcon from './components/icons/GlobeIcon';

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Cold Pressed Coconut Oil', category: 'Oils', price: 450, salePrice: 399, imageUrl: 'https://picsum.photos/seed/oil1/400/400' },
  { id: 2, name: 'A2 Desi Cow Ghee', category: 'Ghee', price: 850, imageUrl: 'https://picsum.photos/seed/ghee1/400/400' },
  { id: 3, name: 'Organic Turmeric Powder', category: 'Spices', price: 250, imageUrl: 'https://picsum.photos/seed/spice1/400/400' },
  { id: 4, name: 'Wild Forest Honey', category: 'Honey', price: 600, salePrice: 549, imageUrl: 'https://picsum.photos/seed/honey1/400/400' },
  { id: 5, name: 'Stone-Ground Wheat Flour', category: 'Flours', price: 180, imageUrl: 'https://picsum.photos/seed/flour1/400/400' },
  { id: 6, name: 'Sun-Dried Red Chilli', category: 'Spices', price: 220, imageUrl: 'https://picsum.photos/seed/spice2/400/400' },
  { id: 7, name: 'Natural Jaggery Powder', category: 'Sweeteners', price: 150, imageUrl: 'https://picsum.photos/seed/sweet1/400/400' },
  { id: 8, name: 'Cold Pressed Groundnut Oil', category: 'Oils', price: 420, salePrice: 380, imageUrl: 'https://picsum.photos/seed/oil2/400/400' },
];

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Pure Ghee', imageUrl: 'https://picsum.photos/seed/catghee/600/400' },
  { id: 2, name: 'Cold-Pressed Oils', imageUrl: 'https://picsum.photos/seed/catoil/600/400' },
  { id: 3, name: 'Natural Sweeteners', imageUrl: 'https://picsum.photos/seed/catsweet/600/400' },
  { id: 4, name: 'Farm-Fresh Spices', imageUrl: 'https://picsum.photos/seed/catspice/600/400' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, quote: "The A2 Ghee from Mahendiyan is simply the best I've ever tasted. The aroma and flavor are so authentic. It has become a staple in my kitchen.", author: 'Priya Sharma', location: 'Mumbai', avatarUrl: 'https://picsum.photos/seed/person1/100/100' },
  { id: 2, quote: "I'm so glad I found their cold-pressed coconut oil. It's pure and feels so light. Perfect for cooking and for my hair care routine.", author: 'Rajesh Kumar', location: 'Chennai', avatarUrl: 'https://picsum.photos/seed/person2/100/100' },
  { id: 3, quote: "Finally, a brand that delivers on its promise of purity. Their turmeric has such a vibrant color and strong fragrance. Highly recommended!", author: 'Anjali Desai', location: 'Ahmedabad', avatarUrl: 'https://picsum.photos/seed/person3/100/100' },
];

export const VALUE_PROPS: ValueProp[] = [
    { id: 1, title: '100% Organic', description: 'Grown without synthetic pesticides and fertilizers.', icon: LeafIcon },
    { id: 2, title: 'Lab Tested Purity', description: 'Verified by third-party labs for quality and safety.', icon: ShieldCheckIcon },
    { id: 3, title: 'Sustainably Sourced', description: 'Ethically sourced from local farms, supporting communities.', icon: GlobeIcon },
    { id: 4, title: 'Free Shipping', description: 'On all orders above ₹999, delivered to your doorstep.', icon: TruckIcon },
];
