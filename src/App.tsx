/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, Filter, ChevronRight } from 'lucide-react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { products } from './data/products';
import { Product, CartItem } from './types';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckoutSuccess(true);
    setCart([]);
    setTimeout(() => setShowCheckoutSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden pt-16">
      <Navbar 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)} 
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
      />

      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full mb-8">
              <Sparkles className="w-3 h-3" />
              New Spring Collection
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8">
              DESIGNED <br />FOR <span className="text-gray-300">PURPOSE.</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-lg mb-10 leading-relaxed">
              Experience the perfect blend of high-performance technology and minimalist aesthetics. Curated for the modern professional.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-black/10"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-10 py-5 bg-white text-black border border-gray-100 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                Explore More
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden rotate-3 shadow-2xl shadow-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=1200"
                alt="Featured Product"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating stats */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-[-40px] bg-white p-6 rounded-3xl shadow-xl border border-gray-50 hidden md:block"
            >
              <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1">Happy Customers</p>
              <p className="text-2xl font-black">12.5K+</p>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Decorative background text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-gray-50 opacity-50 pointer-events-none select-none z-[-1]">
          LUXE
        </div>
      </section>

      {/* Categories & Filter */}
      <section className="px-4 py-8 bg-gray-50/50 border-y border-gray-100" id="products">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  selectedCategory === cat 
                    ? 'bg-black text-white border-black shadow-lg shadow-black/10' 
                    : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-400 px-4">
              <Filter className="w-4 h-4" />
              Filter
            </div>
            <select className="flex-1 md:w-40 px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-semibold outline-none focus:ring-1 focus:ring-black">
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Premium Only</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-4 py-24 min-h-[600px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black tracking-tight mb-2">Featured Products</h2>
              <p className="text-gray-400 text-sm">Showing {filteredProducts.length} results</p>
            </div>
            <a href="#" className="flex items-center gap-2 text-sm font-bold hover:gap-3 transition-all">
              View All <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onViewDetails={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter / Promo */}
      <section className="px-4 py-24 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-black text-white rounded-[3rem] p-12 md:p-24 overflow-hidden relative"
        >
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Get 20% off <br />your first order.
            </h2>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              Join our community and be the first to know about new collections, exclusive events, and limited-edition releases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-8 py-5 bg-white/10 rounded-2xl text-white outline-none focus:ring-1 focus:ring-white/50 border-none backdrop-blur-md"
              />
              <button className="px-10 py-5 bg-white text-black rounded-2xl font-black hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                Subscribe
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="absolute right-[-100px] bottom-[-100px] w-96 h-96 bg-gray-500/20 rounded-full blur-[100px] z-0" />
          <div className="absolute top-1/2 right-24 -translate-y-1/2 opacity-20 hidden lg:block">
            <Sparkles className="w-64 h-64 text-white" />
          </div>
        </motion.div>
      </section>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />

      <ProductDetail 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      {/* Simple Purchase Success Toast */}
      <AnimatePresence>
        {showCheckoutSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-600 text-white px-8 py-4 rounded-2xl shadow-2xl z-[100] font-bold flex items-center gap-3"
          >
            <ShieldCheck className="w-6 h-6" />
            Order Placed Successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ShieldCheck(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
