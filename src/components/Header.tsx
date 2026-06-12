import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ShoppingCart, User, Search, Lock, Menu, X } from 'lucide-react';
// @ts-expect-error - Vite resolves PNG assets statically
import luxuryBrandLogo from '../assets/images/luxury_brand_logo_1780805744896.png';

export const Header: React.FC = () => {
  const { page, setPage, getCartCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check if we are in checkout steps: shipping, payment, review
  const isCheckout = ['shipping', 'payment', 'review'].includes(page);
  const cartCount = getCartCount();

  const handleNav = (p: 'home' | 'collections' | 'cart') => {
    setPage(p);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Brand */}
        <div 
          onClick={() => handleNav('home')} 
          className="flex items-center gap-3 select-none cursor-pointer group"
        >
          <img 
            src={luxuryBrandLogo}
            alt="Luxe Logo Emblem"
            className="w-10 h-10 object-contain border border-slate-850 p-1 group-hover:border-amber-500/30 transition-all opacity-95 group-hover:opacity-100 bg-slate-950/80"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-[0.2em] text-amber-500 font-semibold uppercase transition-colors group-hover:text-amber-400 leading-none">LUXE</span>
            <span className="text-[7px] uppercase tracking-[0.25em] text-slate-500 font-mono mt-1 leading-none">Private Collection</span>
          </div>
        </div>

        {/* Search & Actions (Transactional Checkout vs Main Navigation) */}
        {isCheckout ? (
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-slate-500 select-none">
            <Lock className="w-3.5 h-3.5 text-amber-500" />
            SECURE REQUISITION
          </div>
        ) : (
          <>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-10 font-sans text-[11px] uppercase tracking-[0.2em]">
              <button 
                onClick={() => handleNav('home')}
                className={`transition-all duration-200 hover:text-amber-500 text-left cursor-pointer pb-0.5 ${page === 'home' ? 'text-amber-500 font-bold border-b border-amber-500' : 'text-slate-500'}`}
              >
                Collections
              </button>
              <button 
                onClick={() => handleNav('collections')}
                className={`transition-all duration-200 hover:text-amber-500 text-left cursor-pointer pb-0.5 ${page === 'collections' ? 'text-amber-500 font-bold border-b border-amber-500' : 'text-slate-500'}`}
              >
                Exclusive
              </button>
              <button 
                onClick={() => handleNav('collections')}
                className="transition-colors duration-200 text-slate-500 hover:text-amber-500 text-left cursor-pointer"
              >
                New Arrivals
              </button>
              <button 
                onClick={() => handleNav('collections')}
                className="transition-colors duration-200 text-slate-500 hover:text-amber-500 text-left cursor-pointer"
              >
                Support
              </button>
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-6 text-amber-500">
              <button 
                onClick={() => handleNav('collections')} 
                className="hover:text-amber-400 active:scale-95 transition-transform duration-150 p-1 cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-5 h-5 text-slate-300 hover:text-amber-400" />
              </button>

              <button 
                onClick={() => handleNav('cart')}
                className="hover:text-amber-400 active:scale-95 transition-transform duration-150 p-1 relative cursor-pointer"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 font-sans text-[10px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-slate-900 shadow-md">
                    {cartCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => handleNav('home')} 
                className="hover:text-amber-400 active:scale-95 transition-transform duration-150 p-1 cursor-pointer hidden sm:block"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>

              {/* Mobile menu trigger */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-amber-500 active:scale-95 p-1 transition-transform cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Mobile Drawer (Only visible when open and not checkout) */}
      {!isCheckout && mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 py-6 px-6 space-y-4 flex flex-col items-start shadow-xl animate-in fade-in-20 duration-200">
          <button 
            onClick={() => handleNav('home')}
            className={`w-full text-left py-2 text-base font-bold select-none cursor-pointer ${page === 'home' ? 'text-amber-400' : 'text-slate-300'}`}
          >
            Collections
          </button>
          <button 
            onClick={() => handleNav('collections')}
            className={`w-full text-left py-2 text-base font-bold select-none cursor-pointer ${page === 'collections' ? 'text-amber-400' : 'text-slate-300'}`}
          >
            Exclusive
          </button>
          <button 
            onClick={() => handleNav('collections')}
            className="w-full text-left py-2 text-base font-bold text-slate-300 select-none cursor-pointer"
          >
            New Arrivals
          </button>
          <button 
            onClick={() => handleNav('collections')}
            className="w-full text-left py-2 text-base font-bold text-slate-300 select-none cursor-pointer"
          >
            Support
          </button>
          <div className="h-px bg-slate-800 w-full my-1"></div>
          <button 
            onClick={() => handleNav('cart')}
            className="w-full text-left py-2 flex items-center justify-between text-amber-500 select-none cursor-pointer"
          >
            <span>Shopping Cart ({cartCount})</span>
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      )}
    </header>
  );
};
