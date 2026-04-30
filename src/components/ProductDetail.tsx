/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, Star, ShieldCheck, Truck, RefreshCcw, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetail({ product, onClose, onAddToCart }: ProductDetailProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[80]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-10 lg:inset-y-20 lg:inset-x-40 bg-white z-[90] shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row"
            id="product-detail-modal"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 bg-white/80 backdrop-blur-sm rounded-full z-10 hover:bg-white transition-colors border border-gray-100"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left side: Images */}
            <div className="w-full md:w-1/2 h-64 md:h-full bg-gray-50 flex items-center justify-center p-8">
              <img 
                src={product.image} 
                alt={product.name} 
                className="max-w-full max-h-full object-contain rounded-xl shadow-lg shadow-gray-200/50"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right side: Info */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 lg:p-16 flex flex-col h-full">
              <div className="flex-1">
                <span className="inline-block px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-6">
                  {product.category}
                </span>
                
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {product.name}
                </h2>

                <div className="flex items-center gap-6 mb-8">
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm font-bold ml-1">{product.rating}</span>
                    <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
                  </div>
                  <div className="h-4 w-[1px] bg-gray-200" />
                  <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                    In Stock
                  </span>
                </div>

                <div className="text-4xl font-black text-gray-900 mb-8">
                  ${product.price.toLocaleString()}
                </div>

                <p className="text-gray-600 leading-relaxed mb-10 text-lg">
                  {product.description}
                </p>

                <div className="space-y-4 mb-10">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Key Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-gray-100 mb-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <Truck className="w-5 h-5 text-gray-900" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Free Delivery</p>
                      <p className="text-[10px] text-gray-500">Orders over $50</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <RefreshCcw className="w-5 h-5 text-gray-900" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">30 Day Return</p>
                      <p className="text-[10px] text-gray-500">No questions asked</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <ShieldCheck className="w-5 h-5 text-gray-900" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Secure Payment</p>
                      <p className="text-[10px] text-gray-500">128-bit encryption</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-4">
                <button 
                  onClick={() => onAddToCart(product)}
                  className="flex-1 py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-black/10"
                >
                  <Plus className="w-5 h-5" />
                  Add to Cart
                </button>
                <button 
                  className="px-10 py-5 bg-gray-50 text-gray-900 border border-gray-100 rounded-2xl font-bold hover:bg-gray-100 transition-all"
                >
                  Wishlist
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
