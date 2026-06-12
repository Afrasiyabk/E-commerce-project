import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, Ticket, FileText, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const CartScreen: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    setPage, 
    getCartSubtotal, 
    getCartTax, 
    getCartTotal 
  } = useApp();

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const subtotal = getCartSubtotal();
  const tax = getCartTax();
  const total = getCartTotal();

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'LUXEEUR' || promoCode.trim().toUpperCase() === 'ELITE') {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoApplied(false);
    }
  };

  const finalTotal = promoApplied ? total * 0.9 : total; // 10% promo discount mock

  if (cart.length === 0) {
    return (
      <div className="flex-grow w-full max-w-2xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-6 bg-slate-900 border border-slate-800 rounded-none my-8">
        <span className="text-4xl text-amber-500 font-serif italic">C</span>
        <h2 className="font-serif text-xl italic text-slate-250">Your Cart Ledger is Empty</h2>
        <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
          Before checkout, explore our curated private inventory and select registered timepieces, accessories, or fine jewelry assets.
        </p>
        <button 
          onClick={() => setPage('collections')}
          className="bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded-none cursor-pointer hover:bg-amber-400 active:translate-y-0.5 transition-all"
        >
          Review Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="flex-grow w-full max-w-7xl mx-auto px-6 py-8">
      
      <h1 className="font-serif text-3xl font-normal italic text-slate-200 mb-10 tracking-wide">Reserved Inventory</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: PRODUCTS LIST */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {cart.map((item, idx) => (
            <motion.div 
              key={`${item.product.id}-${item.selectedColor || 'none'}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-slate-900 border border-slate-800 rounded-none p-5 flex flex-col sm:flex-row items-center gap-5 hover:border-amber-500/20 transition-all group"
            >
              {/* Product Image */}
              <div 
                onClick={() => { setPage('details'); }}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-none overflow-hidden flex-shrink-0 bg-slate-950 cursor-pointer border border-slate-800"
              >
                <img 
                  alt={item.product.name} 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" 
                  referrerPolicy="no-referrer"
                  src={item.product.image} 
                />
              </div>

              {/* Product Info Description */}
              <div className="flex-grow flex flex-col justify-between h-auto sm:h-28 w-full">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 
                      onClick={() => { setPage('details'); }}
                      className="font-serif text-base font-normal text-slate-200 hover:text-amber-500 transition-colors cursor-pointer"
                    >
                      {item.product.name}
                    </h3>
                    {item.selectedColor && (
                      <p className="font-mono text-[9px] text-slate-500 mt-1 uppercase tracking-widest">
                        Variant: <span className="text-slate-400 font-bold">{item.selectedColor}</span>
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-xs font-bold text-amber-500">
                    ${item.product.price.toFixed(2)}
                  </span>
                </div>

                {/* Dials controls */}
                <div className="flex justify-between items-center mt-3 sm:mt-auto">
                  <div className="flex items-center border border-slate-800 rounded-none bg-slate-950 h-9">
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedColor)}
                      className="px-3 text-slate-500 hover:text-amber-500 cursor-pointer py-1"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono text-xs text-slate-400 w-6 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedColor)}
                      className="px-3 text-slate-500 hover:text-amber-500 cursor-pointer py-1"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                    className="text-slate-600 hover:text-rose-500 transition-colors p-2 rounded-none hover:bg-slate-850/50 cursor-pointer"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Continue button */}
          <div className="pt-4">
            <button 
              onClick={() => setPage('collections')}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider text-slate-400 hover:text-amber-500 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Catalog
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: ORDER SUMMARY */}
        <div className="lg:col-span-4 mt-8 lg:mt-0">
          <div className="bg-slate-900 border border-slate-800 rounded-none p-6 lg:sticky lg:top-28 shadow-lg">
            
            <h2 className="font-serif text-base italic font-normal text-slate-200 mb-6 flex items-center gap-2 border-b border-slate-800 pb-3">
              <FileText className="w-3.5 h-3.5 text-amber-500" /> Account Statement
            </h2>

            <div className="space-y-4 mb-6 border-b border-slate-800 pb-6 font-sans text-xs text-slate-500">
              <div className="flex justify-between">
                <span>Asset Valuation</span>
                <span className="font-mono text-slate-350 font-bold">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>Inbound Freight</span>
                <span className="font-mono text-slate-450 italic">Calculated at dispatch</span>
              </div>
              <div className="flex justify-between">
                <span>Assigned Tax (9%)</span>
                <span className="font-mono text-slate-350 font-bold">${tax.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-500">
                  <span>Elite Retainer (10%)</span>
                  <span>-${(total * 0.1).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center mb-6">
              <span className="font-serif text-sm text-slate-200">Pre-Shipping Balance</span>
              <span className="font-mono text-xl font-bold text-amber-500">
                ${finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2})}
              </span>
            </div>

            {/* Promo code field */}
            <form onSubmit={handleApplyPromo} className="mb-6">
              <div className="flex gap-2">
                <div className="relative flex-grow">
                  <Ticket className="w-3.5 h-3.5 text-slate-700 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Retainer code (ELITE)" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-none py-2 pl-9 pr-3 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition-all placeholder:text-slate-700"
                  />
                </div>
                <button 
                  type="submit" 
                  className="bg-transparent border border-slate-800 hover:border-amber-500 text-slate-400 hover:text-amber-500 px-4 rounded-none text-xs uppercase tracking-wider font-bold transition-colors cursor-pointer"
                >
                  Verify
                </button>
              </div>
              {promoApplied && (
                <p className="text-[10px] text-emerald-500 font-sans mt-2 flex items-center gap-1 leading-none">
                  <Check className="w-3 h-3 stroke-[3px]" /> Retention discount credited.
                </p>
              )}
              {promoError && (
                <p className="text-[10px] text-rose-500 font-sans mt-2">
                  Key unrecognized. Enter 'ELITE'.
                </p>
              )}
            </form>

            <button 
              onClick={() => setPage('shipping')}
              className="w-full bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold py-4 rounded-none hover:bg-amber-400 active:translate-y-0.5 transition-all cursor-pointer"
            >
              Initiate Dispatch Setup
            </button>

            {/* Credit cards lists footer options */}
            <div className="flex justify-center items-center gap-3 text-slate-600 mt-6 opacity-80">
              <CreditCard className="w-4 h-4" />
              <span className="font-mono text-[8px] uppercase tracking-widest text-slate-600">SECURE_SSL_TRANSACTION</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
