/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Instagram, Twitter, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6 text-center md:text-left">
            <a href="/" className="text-2xl font-black tracking-tighter">
              LUXE<span className="font-light">BUY</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Curating the finest minimalist products for your modern lifestyle. Quality and design at the heart of everything we do.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-medium">
              <li><a href="#" className="hover:text-black transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Collections</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Luxe Account</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-medium">
              <li><a href="#" className="hover:text-black transition-colors">Manage Account</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="text-center md:text-left space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest">Newsletter</h4>
            <div className="space-y-4">
              <p className="text-xs text-gray-400">Subscribe for exclusive offers and news.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full pl-4 pr-12 py-3 bg-gray-50 rounded-xl text-sm focus:ring-1 focus:ring-black outline-none border-none transition-all"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black text-white rounded-lg hover:scale-105 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-gray-50 text-[10px] uppercase font-bold tracking-widest text-gray-300">
          <p>© 2026 LUXEBUY INC. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-gray-600">Terms</a>
            <a href="#" className="hover:text-gray-600">Privacy</a>
            <a href="#" className="hover:text-gray-600">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
