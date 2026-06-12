import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { products, bundleOffers } from '../data';
import { Product } from '../types';
import { Star, ShoppingCart, Info, Check, Plus, Minus, ChevronRight, ChevronDown, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetailsScreen: React.FC = () => {
  const { selectedProductId, setSelectedProductId, addToCart } = useApp();
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeThumb, setActiveThumb] = useState<number>(0);
  const [cartFeedback, setCartFeedback] = useState(false);

  // Find active product
  const product = products.find(p => p.id === selectedProductId) || products[4]; // fallbacks

  useEffect(() => {
    // Reset inputs on product changes
    if (product) {
      setSelectedColor(product.colorOptions?.[0]?.name || '');
      setQuantity(1);
      setActiveThumb(0);
    }
  }, [selectedProductId, product]);

  if (!product) {
    return <div className="p-16 text-center text-slate-400">Loading Product Registry...</div>;
  }

  // Thumbnails array mapping: Active primary image, and alternative mock angles, and video thumb
  const thumbnails = [
    product.image,
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB4GyAC5riZgCQqLPTwQqONj8yCK9K7CSsjR0sVTofn-MdrdRFrYRciecuRps0Nx_5Y3KZTUtmtaCdLt5AG1MA3FMlrtyrTeQ1g88pH8JJf7g3iWb-oWVC8AUsZYcti-pvXc3bj0YRWl5PcIYuTljPSfCzDhoESIgEhh_ls4W2eqdUA_Zyg8WK5nOWXaALsq0hCtGJagaQqkv8OobTxf2OClVec3-dV7mEXiE1O2ZgtOF3LUvloaX69bGnF-LQ80nhTQjJ7T9buM3M',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCIhARugk2YPRAnfgjPALNV40FNrzzYNOAmaBIw8svYTRdECmLJsxGtMQ93IXakt027E_YBXBwjeRwZq7f4dBSJAhCcGBnDU9Bwn8ohPa3bvbZw9E6f408Q4YOinuwsJug8qYrhVd2Oxc1k66Co1ERjhkCidmRDpurOh1B8teazORk3p48KguxDbp_nSiX8f-9fkdnP8vmjGFUTBtRjuWkbXI1Zzd4yuqJ7981XUb-jhuFzfZaQSv-i0XvzCDFfR5zawhdElh8Bzao',
  ];

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    setCartFeedback(true);
    setTimeout(() => setCartFeedback(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    // Directly go to checkout
    window.location.hash = '#cart'; // fallback visually or set page
    // Let's set it in state
    setSelectedProductId(product.id);
  };

  // Convert related bundle items to clickable products if they match local specs
  const handleSetUpClick = (bundleName: string) => {
    // Search inside products lists if there is matching category item, else raise alert
    const match = products.find(p => p.name.toLowerCase().includes(bundleName.toLowerCase().split(' ')[0]));
    if (match) {
      setSelectedProductId(match.id);
    } else {
      // Find similar specs or add standard fallback
      setSelectedProductId('aura-anc-pro');
    }
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="flex-grow w-full max-w-7xl mx-auto px-6 py-8">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-1 font-sans text-[10px] text-slate-500 uppercase tracking-[0.2em] mb-6">
        <span className="hover:text-amber-500 cursor-pointer">Catalog</span>
        <ChevronRight className="w-2.5 h-2.5 text-slate-700" />
        <span className="hover:text-amber-500 cursor-pointer">{product.category}</span>
        <ChevronRight className="w-2.5 h-2.5 text-slate-700" />
        <span className="text-slate-350 truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main Container - 2 Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        
        {/* LEFT COLUMN: GALLERIES */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="w-full aspect-square rounded-none overflow-hidden bg-slate-900 border border-slate-800 relative group shadow-lg">
            <img 
              alt={product.name} 
              className="w-full h-full object-cover transition-all duration-500" 
              referrerPolicy="no-referrer"
              src={thumbnails[activeThumb] || product.image} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
            
            {/* Luminous Specifier Tag */}
            <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-none border border-slate-800 text-[9px] font-mono tracking-widest text-amber-500">
              SPECIFICATION_CERTIFIED
            </div>
          </div>

          {/* Thumbnails list mapping */}
          <div className="grid grid-cols-4 gap-4">
            {thumbnails.map((t, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveThumb(idx)}
                className={`aspect-square rounded-none border-2 overflow-hidden transition-all duration-150 cursor-pointer bg-slate-900 ${activeThumb === idx ? 'border-amber-500' : 'border-slate-800 hover:border-slate-700'}`}
              >
                <img 
                  alt={`Thumbnail ${idx + 1}`} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  src={t} 
                />
              </button>
            ))}
            
            {/* Play Button Mock Video Placeholder */}
            <div className="aspect-square rounded-none border border-slate-800 overflow-hidden cursor-pointer flex items-center justify-center bg-slate-900 hover:border-amber-500 transition-colors">
              <div className="flex flex-col items-center justify-center text-amber-500">
                <Play className="w-5 h-5 fill-amber-500" />
                <span className="font-mono text-[8px] uppercase tracking-widest mt-1 text-slate-500">PLAY DEMO</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DETAILS SUMMARY */}
        <div className="lg:col-span-6 flex flex-col">
          
          {/* Header Reviews Score */}
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-slate-800'}`} 
                />
              ))}
            </div>
            <span className="font-sans text-xs text-slate-500">{product.rating} ({product.reviewsCount} reviews)</span>
            <span className="px-2.5 py-0.5 rounded-none bg-slate-900 border border-slate-800 text-[8px] uppercase tracking-[0.25em] text-emerald-500 font-bold ml-auto">
              IN REQUISITION
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl italic text-slate-200 font-normal mb-2 leading-tight tracking-wide">
            {product.name}
          </h1>
          
          <p className="font-mono text-2xl font-light text-amber-500 mb-6">
            ${product.price.toFixed(2)}
          </p>
          
          <div className="h-px w-full bg-slate-800/60 mb-6" />

          {/* COLOR SELECTOR */}
          {product.colorOptions && product.colorOptions.length > 0 && (
            <div className="mb-6">
              <p className="font-mono text-[9px] uppercase text-slate-500 tracking-widest mb-3">
                Selected Shading: <span className="text-slate-250 font-bold ml-1">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {product.colorOptions.map((opt) => (
                  <button 
                    key={opt.name}
                    onClick={() => setSelectedColor(opt.name)}
                    className={`w-7 h-7 rounded-none border transition-all cursor-pointer relative flex items-center justify-center ${selectedColor === opt.name ? 'border-amber-500 scale-105' : 'border-slate-800 hover:scale-102 hover:opacity-90'}`}
                    style={{ backgroundColor: opt.hex }}
                    title={opt.name}
                  >
                    {selectedColor === opt.name && (
                      <Check className="w-3.5 h-3.5 text-slate-950 font-black stroke-[3.5px]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUANTITY & ACTIONS ACCENT */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[9px] uppercase text-slate-500 tracking-widest">Quantity:</span>
              <div className="flex items-center border border-slate-800 rounded-none bg-slate-900 h-10 w-28 justify-between px-2">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="text-slate-500 hover:text-amber-500 p-1.5 cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono text-xs text-slate-350 w-6 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="text-slate-500 hover:text-amber-500 p-1.5 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full mt-2">
              <button 
                onClick={handleAddToCart}
                className={`flex-1 bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold py-3.5 px-6 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden ${cartFeedback ? 'bg-emerald-500 text-white' : 'hover:bg-amber-400 active:translate-y-0.5'}`}
              >
                {cartFeedback ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5px]" /> Assigned
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-3.5 h-3.5" /> Acquire Asset
                  </>
                )}
              </button>
              <button 
                onClick={handleBuyNow}
                className="flex-1 bg-transparent border border-slate-850 text-slate-400 text-xs uppercase tracking-widest font-sans font-bold py-3.5 px-6 rounded-none transition-all hover:border-amber-500 hover:text-amber-500 active:translate-y-0.5 cursor-pointer"
              >
                Bespoke Acquisition
              </button>
            </div>
          </div>

          {/* COLLAPSIBLE ACCORDIONS PANEL */}
          <div className="border-t border-slate-800/60 pt-2 space-y-1">
            
            <details className="group border-b border-slate-800/40 pb-1 cursor-pointer" open>
              <summary className="flex justify-between items-center py-3 font-serif italic text-sm text-slate-300 list-none focus:outline-none">
                Executive Synthesis
                <ChevronDown className="w-3.5 h-3.5 text-slate-600 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="font-sans text-xs text-slate-500 pb-3 leading-relaxed">
                {product.description}
              </p>
            </details>

            <details className="group border-b border-slate-800/40 pb-1 cursor-pointer">
              <summary className="flex justify-between items-center py-3 font-serif italic text-sm text-slate-300 list-none focus:outline-none">
                Bespoke Anatomy
                <ChevronDown className="w-3.5 h-3.5 text-slate-600 group-open:rotate-180 transition-transform" />
              </summary>
              <ul className="list-disc pl-4 space-y-1.5 pb-4 font-sans text-xs text-slate-500">
                {product.specifications.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </details>

            <details className="group border-b border-slate-800/40 pb-1 cursor-pointer">
              <summary className="flex justify-between items-center py-3 font-serif italic text-sm text-slate-300 list-none focus:outline-none">
                Endorsements ({product.reviewsCount})
                <ChevronDown className="w-3.5 h-3.5 text-slate-600 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="pb-4 font-sans text-xs text-slate-500 space-y-4">
                <div className="border-l-2 border-amber-500 pl-3">
                  <p className="italic">"Absolutely gorgeous build quality. The aluminum weights feel premium and the soundstage is deep."</p>
                  <p className="mt-1 font-mono text-[9px] text-slate-600">— Marcus V., Verified Buyer</p>
                </div>
                <div className="border-l-2 border-amber-500 pl-3">
                  <p className="italic">"Stellar noise canceler. Use them in flight and total quiet descends. Best luxury purchase of the year."</p>
                  <p className="mt-1 font-mono text-[9px] text-slate-600">— Sarah K., Verified Architect</p>
                </div>
              </div>
            </details>

          </div>

        </div>
      </div>

      {/* RELATED BENTO / COMPLETE YOUR SETUP SECTION */}
      <section className="mt-16 pt-16 border-t border-slate-800/60">
        <div className="flex flex-col gap-1 mb-8">
          <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.25em]">Curation Compliments</span>
          <h2 className="font-serif text-2xl sm:text-3xl italic text-slate-200">The Bespoke Pairings</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Highlight Combo Bento Box (Aura Charging Stand) - Spans 2 Columns */}
          <div 
            onClick={() => handleSetUpClick('Stand')}
            className="md:col-span-2 bg-slate-900 rounded-none border border-slate-800 overflow-hidden group cursor-pointer relative hover:border-amber-500/40 hover:shadow-[0_12px_40px_rgba(197,160,89,0.06)] transition-all duration-300 min-h-[300px] flex items-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10 p-8 flex flex-col justify-center max-w-[60%]">
              <span className="font-mono text-[9px] text-amber-500 mb-1 tracking-widest uppercase font-bold">BUNDLE OFFER</span>
              <h3 className="font-serif text-xl italic font-normal text-slate-100 mb-2 leading-tight">Aura Charging Stand</h3>
              <p className="font-sans text-xs text-slate-500 mb-6 line-clamp-2">Precision machined aluminum stand with integrated inductive wireless charging base plate details.</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="font-mono text-sm font-bold text-amber-500">$120.00</span>
                <span className="w-8 h-8 rounded-none border border-slate-800 flex items-center justify-center text-slate-400 group-hover:border-amber-500 group-hover:text-amber-500 group-hover:translate-x-1.5 transition-all font-sans text-xs">➔</span>
              </div>
            </div>
            
            <img 
              alt="Charging Stand" 
              className="absolute right-0 top-0 w-1/2 h-full object-cover transition-transform duration-500 group-hover:scale-102" 
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBfHA1fzi8-IiUhRk-Y--E71dZGVKoRkdbKZZXYFm0VUcwcf21yjqasl1j2VvGSJu2hR4N37Kk3Zq45sXMAsSEyKfRG8cebtWzjjs0M9KUcGcAcD_erkspcNqPJ14hmKbAvvzcHJ0BRqo1zesycyMXxzLObplXqB20KwMPrSxr75Ux-1E4viGGNg7OKaWFBsLG8GabQcn63clB9YZibQ6BPSTxjAuXCvW7zBqNO4nbxS0iM06qZXwrpyA0FgDmnCQHGIJ1NDHbxZ8" 
            />
          </div>

          {/* Auxiliary Items standard blocks */}
          {bundleOffers.slice(1, 4).map((offer, idx) => (
            <div 
              key={offer.id}
              onClick={() => handleSetUpClick(offer.name)}
              className="bg-slate-900 rounded-none border border-slate-800 overflow-hidden group cursor-pointer flex flex-col hover:border-amber-500/40 hover:shadow-[0_12px_40px_rgba(197,160,89,0.06)] transition-all duration-300"
            >
              <div className="w-full aspect-[4/3] relative overflow-hidden bg-slate-950 rounded-none border-b border-slate-950">
                <img 
                  alt={offer.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" 
                  referrerPolicy="no-referrer"
                  src={offer.image} 
                />
              </div>
              <div className="p-5 flex flex-col flex-grow justify-between gap-3">
                <h4 className="font-serif text-base font-normal text-slate-200 group-hover:text-amber-500 transition-colors">
                  {offer.name}
                </h4>
                <div className="flex justify-between items-end border-t border-slate-800/40 pt-3">
                  <span className="font-mono text-xs font-bold text-amber-500">${offer.price.toFixed(2)}</span>
                  <span className="font-sans text-[10px] text-slate-500 font-bold uppercase tracking-widest group-hover:text-amber-500 transition-colors">➔</span>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};
