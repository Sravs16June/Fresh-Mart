import { Product } from '@/contexts/CartContext';
import tomatoesImg from '@/assets/tomatoes.jpg';
import broccoliImg from '@/assets/broccoli.jpg';
import bananasImg from '@/assets/bananas.jpg';
import carrotsImg from '@/assets/carrots.jpg';
import breadImg from '@/assets/bread.jpg';
import applesImg from '@/assets/apples.jpg';
import milkImg from '@/assets/milk.jpg';
import eggsImg from '@/assets/eggs.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Tomatoes',
    price: 4.99,
    image: tomatoesImg,
    category: 'Vegetables',
    description: 'Fresh, vine-ripened organic tomatoes. Perfect for salads, sauces, and cooking.',
    unit: 'per lb',
  },
  {
    id: '2',
    name: 'Fresh Broccoli',
    price: 3.49,
    image: broccoliImg,
    category: 'Vegetables',
    description: 'Crisp, green organic broccoli florets. Rich in vitamins and nutrients.',
    unit: 'per head',
  },
  {
    id: '3',
    name: 'Ripe Bananas',
    price: 2.99,
    image: bananasImg,
    category: 'Fruits',
    description: 'Sweet, perfectly ripe organic bananas. Great for snacking or smoothies.',
    unit: 'per bunch',
  },
  {
    id: '4',
    name: 'Fresh Carrots',
    price: 3.99,
    image: carrotsImg,
    category: 'Vegetables',
    description: 'Crunchy, sweet organic carrots with greens. Perfect for snacking or cooking.',
    unit: 'per lb',
  },
  {
    id: '5',
    name: 'Artisan Bread',
    price: 5.99,
    image: breadImg,
    category: 'Bakery',
    description: 'Freshly baked whole wheat artisan bread. Made daily with organic ingredients.',
    unit: 'per loaf',
  },
  {
    id: '6',
    name: 'Organic Apples',
    price: 4.49,
    image: applesImg,
    category: 'Fruits',
    description: 'Crisp, juicy organic apples. Mix of red and green varieties.',
    unit: 'per lb',
  },
  {
    id: '7',
    name: 'Farm Fresh Milk',
    price: 6.99,
    image: milkImg,
    category: 'Dairy',
    description: 'Fresh organic whole milk from local farms. Rich and creamy.',
    unit: 'per bottle',
  },
  {
    id: '8',
    name: 'Free-Range Eggs',
    price: 7.99,
    image: eggsImg,
    category: 'Dairy',
    description: 'Farm fresh free-range eggs. Mix of brown and white eggs.',
    unit: 'per dozen',
  },
];

export const categories = ['All', 'Vegetables', 'Fruits', 'Bakery', 'Dairy'];
