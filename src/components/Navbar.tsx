/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingCart, Search, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearch: (query: string) => void;
}

export default function Navbar({ cartCount, onOpenCart, searchQuery, onSearch }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-gray-100 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 lg:hidden text-gray-600 hover:text-black transition-colors" 
            id="mobile-menu-toggle"
          >
            <Menu className="w-6 h-6" />
          </button>
          <a href="/" className="text-xl font-black tracking-tighter text-black" id="logo">
            LUXE<span className="font-light">BUY</span>
          </a>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-gray-400">
          <a href="#" className="hover:text-black transition-colors uppercase tracking-widest">New Arrivals</a>
          <a href="#" className="hover:text-black transition-colors uppercase tracking-widest">Categories</a>
          <a href="#" className="hover:text-black transition-colors uppercase tracking-widest">Sale</a>
          <a href="#" className="hover:text-black transition-colors uppercase tracking-widest">About</a>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-full text-sm w-48 lg:w-64 focus:ring-2 focus:ring-black/5 outline-none transition-all"
              id="search-input"
            />
          </div>
          
          <button className="p-2 text-gray-600 hover:text-black transition-colors relative" id="user-profile">
            <User className="w-6 h-6" />
          </button>
          
          <button 
            onClick={onOpenCart}
            className="p-2 text-gray-600 hover:text-black transition-colors relative"
            id="cart-toggle"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-1 right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white z-[110] p-8 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <a href="/" className="text-xl font-black tracking-tighter text-black">
                  LUXE<span className="font-light">BUY</span>
                </a>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-8 flex-1">
                <div className="space-y-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Collections</p>
                  <a href="#" className="block text-2xl font-bold hover:text-gray-500 transition-colors">New Arrivals</a>
                  <a href="#" className="block text-2xl font-bold hover:text-gray-500 transition-colors">Best Sellers</a>
                  <a href="#" className="block text-2xl font-bold hover:text-gray-500 transition-colors">Limited Edition</a>
                </div>

                <div className="space-y-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Categories</p>
                  <a href="#" className="block text-xl font-semibold hover:text-gray-500 transition-colors">Electronics</a>
                  <a href="#" className="block text-xl font-semibold hover:text-gray-500 transition-colors">Wearables</a>
                  <a href="#" className="block text-xl font-semibold hover:text-gray-500 transition-colors">Accessories</a>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <button className="w-full py-4 bg-black text-white rounded-2xl font-bold mb-4">
                  Log In
                </button>
                <p className="text-center text-xs text-gray-400">
                  New here? <a href="#" className="text-black font-bold">Create an account</a>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
