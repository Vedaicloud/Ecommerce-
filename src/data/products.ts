import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Experience pure sound with our flagship noise-canceling headphones. Perfect for travel, work, and everything in between.',
    price: 299.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviews: 1250,
    features: ['40h Battery Life', 'Active Noise Canceling', 'Hi-Res Audio', 'Bluetooth 5.2']
  },
  {
    id: '2',
    name: 'Minimalist Smart Watch',
    description: 'Track your health and stay connected with this sleek, minimalist smart watch. Designed for those who appreciate understated elegance.',
    price: 199.50,
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    reviews: 840,
    features: ['Heart Rate Monitor', '7-Day Battery', 'Water Resistant', 'OLED Display']
  },
  {
    id: '3',
    name: 'Leather Everyday Backpack',
    description: 'A premium leather backpack for your daily commute. Spacious enough for a 15-inch laptop and your essentials.',
    price: 145.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviews: 420,
    features: ['Full-Grain Leather', 'Laptop Compartment', 'Adjustable Straps', 'Hidden Pocket']
  },
  {
    id: '4',
    name: 'Ergonomic Mechanical Keyboard',
    description: 'Boost your productivity with a mechanical keyboard that feels as good as it looks. Tactile, responsive, and durable.',
    price: 129.99,
    category: 'Computers',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    reviews: 610,
    features: ['Cherry MX Brown', 'RGB Backlighting', 'Compact Layout', 'Solid Aluminum Case']
  },
  {
    id: '5',
    name: 'Smart Indoor Garden',
    description: 'Grow fresh herbs year-round with our automated indoor garden. No green thumb required.',
    price: 89.00,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    reviews: 320,
    features: ['LED Grow Light', 'Self-Watering', 'Nutrient Reminder', '3 Plants Included']
  },
  {
    id: '6',
    name: 'Portable High-Res Projector',
    description: 'Transform any room into a home theater with this compact, powerful projector. 1080p resolution and built-in speakers.',
    price: 349.00,
    category: 'Entertainment',
    image: 'https://images.unsplash.com/photo-1535016120720-40c646bebbbb?auto=format&fit=crop&q=80&w=800',
    rating: 4.4,
    reviews: 180,
    features: ['1080p Support', '200" Max Screen', 'HDMI & Wi-Fi', 'Long Lamp Life']
  },
  {
    id: '7',
    name: 'Abstract Marble Coasters',
    description: 'Protect your surfaces with style. These hand-carved marble coasters feature unique natural patterns.',
    price: 35.00,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1616489953149-805c87930182?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviews: 95,
    features: ['Hand-Carved', 'Natural Marble', 'Cork Non-Slip Base', 'Set of 4']
  }
];
