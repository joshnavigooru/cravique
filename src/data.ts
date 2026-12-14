import type { Product, Restaurant } from './types';

export const restaurants: Restaurant[] = [
  {
    id: 1,
    name: 'Biryani House',
    rating: 5,
    tag: 'Indian • Biryani',
    deliveryTime: '30-40 min',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Andhra Mess',
    rating: 4,
    tag: 'South Indian • Meals',
    deliveryTime: '20-30 min',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Punjabi Dhaba',
    rating: 5,
    tag: 'North Indian • Curries',
    deliveryTime: '40-50 min',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop',
  },
];

export const products: Product[] = [
  {
    id: 1,
    restaurant_id: 1,
    name: 'Chicken Dum Biryani',
    price: 299,
    description: 'Authentic Hyderabadi dum biryani cooked with fragrant basmati rice and tender chicken.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 2,
    restaurant_id: 1,
    name: 'Mutton Biryani',
    price: 449,
    description: 'Spicy and flavorful mutton biryani made with premium spices.',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 3,
    restaurant_id: 3,
    name: 'Butter Chicken',
    price: 350,
    description: 'Creamy, mildly spiced tomato gravy with tender pieces of marinated chicken.',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 13,
    restaurant_id: 2,
    name: 'Pappu Dal',
    price: 120,
    description: 'Traditional Andhra comfort lentil dish tempered with garlic, mustard seeds, and ghee.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 14,
    restaurant_id: 2,
    name: 'Gongura Pickle Rice',
    price: 180,
    description: 'Tangy sorrel leaf spiced rice served in authentic Andhra style.',
    image: 'https://images.unsplash.com/photo-1621287957361-d603a1fc6c52?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 15,
    restaurant_id: 2,
    name: 'Curd Rice',
    price: 100,
    description: 'Cooling yogurt rice finished with curry leaves, ginger, and roasted cashews.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=400&auto=format&fit=crop',
  },
];
