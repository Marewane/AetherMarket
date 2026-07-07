import React from 'react';
import { Typography } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-2">
              <StorefrontIcon className="text-brand-violet" />
              <span className="text-lg font-black tracking-tight text-gradient">
                AetherMarket
              </span>
            </div>
            <Typography variant="body2" className="text-slate-500 max-w-xs leading-relaxed">
              The next-generation marketplace. Buy, sell, and trade high-fidelity digital art, electronics, apparel, and design assets with absolute fluid security.
            </Typography>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-800 tracking-wider uppercase mb-4">Marketplace</h3>
            <ul className="space-y-2">
              <li><a href="/catalog" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">All Products</a></li>
              <li><a href="/catalog?category=Electronics" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">Electronics</a></li>
              <li><a href="/catalog?category=Digital Art" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">Digital Art</a></li>
              <li><a href="/catalog?category=Apparel" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">Apparel</a></li>
            </ul>
          </div>

          {/* Seller Resources */}
          <div>
            <h3 className="text-sm font-semibold text-slate-800 tracking-wider uppercase mb-4">Sell</h3>
            <ul className="space-y-2">
              <li><a href="/sell" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">Seller Dashboard</a></li>
              <li><a href="/sell" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">List an Item</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">Trading Fees (0%)</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-brand-violet transition-colors">Merchant Guidelines</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 tracking-wider uppercase mb-4">Subscribe</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Get notified on product drops, trending collections, and platform updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-brand-violet transition-colors"
              />
              <button className="bg-brand-violet hover:bg-brand-violet/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 shadow-md shadow-brand-violet/10 border-none">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Typography variant="body2" className="text-slate-400">
            &copy; {new Date().getFullYear()} AetherMarket Inc. Designed for premium web experiences.
          </Typography>
          <div className="flex space-x-6">
            <a href="#" className="text-slate-400 hover:text-slate-600 text-sm">Terms</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 text-sm">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 text-sm">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
