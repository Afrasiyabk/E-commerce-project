import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { products } from '../data';
import { Product } from '../types';
import { Search, Grid, List as ListIcon, Star, Heart, Sliders, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CollectionsScreen: React.FC = () => {
  const {
    setSelectedProductId,
    setPage,
    categories,
    setCategories,
    priceRange,
    setPriceRange,
    ratingFilter,
    setRatingFilter,
    inStockOnly,
    setInStockOnly,
    searchQuery,
    setSearchQuery,
    sortOption,
    setSortOption
  } = useApp();

  const [isLoading, setIsLoading] = useState(true);
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [limit, setLimit] = useState(6);

  // Trigger brief elite loader for realism
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const handleCategoryToggle = (cat: string) => {
    setCategories(prev => {
      if (prev.includes(cat)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter(c => c !== cat);
      }
      return [...prev, cat];
    });
  };

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setPage('details');
  };

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setLikedMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter & Sort logic
  const filteredProducts = products.filter(p => {
    // 1. Category search matches (support minor casing alignment)
    const categoryMatch = categories.some(cat => p.category.toLowerCase() === cat.toLowerCase());
    
    // 2. Price filter
    const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
    
    // 3. Rating filter
    const ratingMatch = p.rating >= ratingFilter;
    
    // 4. Stock simulation (In stock only)
    const stockMatch = inStockOnly ? !p.isLimited : true;

    // 5. Query matching name/description/sku
    const query = searchQuery.trim().toLowerCase();
    const queryMatch = query ? (
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query)
    ) : true;

    return categoryMatch && priceMatch && ratingMatch && stockMatch && queryMatch;
  });

  // Sort criteria logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'Price: High to Low') {
      return b.price - a.price;
    }
    if (sortOption === 'Price: Low to High') {
      return a.price - b.price;
    }
    if (sortOption === 'Newest Arrivals') {
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    }
    // popular is default
    return b.rating - a.rating;
  });

  const visibleProducts = sortedProducts.slice(0, limit);

  return (
    <div className="grow w-full max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">
      
      {/* LEFT SIDEBAR: FILTERS */}
      <aside className="w-full md:w-65 shrink-0 flex flex-col gap-6">
        <div className="bg-slate-900 rounded-none border border-slate-800 p-6 shadow-sm">
          
          {/* Search Field */}
          <div className="mb-6 pb-6 border-b border-slate-800">
            <h3 className="font-mono text-[9px] uppercase text-slate-500 tracking-[0.2em] mb-3">Filter Ledgers</h3>
            <div className="relative text-slate-400 focus-within:text-amber-500">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 transition-colors" />
              <input 
                type="text"
                placeholder="Query register..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-none py-2 pl-9 pr-3 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500 transition-all font-sans"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6 pb-6 border-b border-slate-800">
            <h3 className="font-serif text-sm italic text-slate-200 mb-4">Private Sectors</h3>
            <ul className="space-y-3 font-sans text-xs text-slate-400">
              {['Timepieces', 'Leather Goods', 'Fine Jewelry', 'Accessories', 'Fashion', 'Beauty'].map((cat) => {
                const checked = categories.some(c => c.toLowerCase() === cat.toLowerCase());
                return (
                  <li key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleCategoryToggle(cat)}
                      className="rounded-none border-slate-850 bg-slate-950 text-amber-500 focus:ring-amber-500 cursor-pointer w-3.5 h-3.5"
                    />
                    <span className="group-hover:text-amber-400 transition-colors text-slate-300">{cat}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Price Range */}
          <div className="mb-6 pb-6 border-b border-slate-800">
            <h3 className="font-serif text-sm italic text-slate-200 mb-4">Value Threshold</h3>
            <div className="px-1 flex flex-col gap-4">
              <input 
                type="range"
                min="50"
                max="5000"
                step="50"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full accent-amber-500 h-1 bg-slate-850 rounded-none appearance-auto cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-500">
                <span>$50</span>
                <span>Max: ${priceRange[1].toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-6 pb-6 border-b border-slate-800">
            <h3 className="font-serif text-sm italic text-slate-200 mb-4">Priority Class</h3>
            <ul className="space-y-3">
              {[5, 4].map((star) => (
                <li 
                  key={star} 
                  onClick={() => setRatingFilter(star)}
                  className="flex items-center gap-3 cursor-pointer group text-xs text-slate-400"
                >
                  <input 
                    type="radio"
                    name="rating-filter"
                    checked={ratingFilter === star}
                    onChange={() => {}}
                    className="border-slate-850 bg-slate-950 text-amber-500 focus:ring-amber-550 w-3.5 h-3.5 cursor-pointer"
                  />
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3 h-3 ${i < star ? 'fill-amber-500' : 'text-slate-800'}`} 
                      />
                    ))}
                  </div>
                  {star === 4 && <span className="text-slate-500 font-serif italic">& Up</span>}
                </li>
              ))}
            </ul>
          </div>

          {/* Availability (In Stock Only Toggle) */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-sm italic text-slate-200">Limited Lines</h3>
              <button 
                onClick={() => setInStockOnly(!inStockOnly)}
                className={`w-9 h-5 rounded-none transition-colors relative cursor-pointer ${inStockOnly ? 'bg-amber-500' : 'bg-slate-850'}`}
                aria-label="Toggle In Stock"
              >
                <span className={`absolute top-0.5 w-4 h-4 bg-slate-950 transition-all ${inStockOnly ? 'left-4.5' : 'left-0.5'}`} />
              </button>
            </div>
          </div>

        </div>
      </aside>

      {/* RIGHT PRODUCTS LIST/GRID CONTAINER */}
      <section className="grow flex flex-col gap-6">
        
        {/* Top Controls Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900 rounded-none border border-slate-800 p-4 px-6 shadow-sm gap-4">
          <div className="flex flex-col gap-1">
            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="hover:text-amber-500 cursor-pointer">Registrar</span>
              <ChevronRight className="w-2.5 h-2.5 text-slate-700" />
              <span className="text-amber-500">Collections</span>
            </div>
            <p className="font-sans text-[11px] text-slate-400">
              Allocated <span className="font-bold text-amber-500">{visibleProducts.length}</span> of <span className="font-bold text-slate-500">{filteredProducts.length}</span> private reserves
            </p>
          </div>

          {/* Sort & Views */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
            <div className="relative">
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="appearance-none bg-slate-950 border border-slate-850 rounded-none py-2 pl-4 pr-10 text-xs text-slate-300 focus:outline-none focus:border-amber-500 cursor-pointer font-sans"
              >
                <option>Sort: Popular</option>
                <option>Price: High to Low</option>
                <option>Price: Low to High</option>
                <option>Newest Arrivals</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600 text-[9px] uppercase font-mono">▼</span>
            </div>

            <div className="flex bg-slate-950 border border-slate-850 rounded-none overflow-hidden">
              <button 
                onClick={() => setViewType('grid')}
                className={`p-2 transition-colors cursor-pointer rounded-none ${viewType === 'grid' ? 'bg-slate-850 text-amber-500' : 'text-slate-600 hover:text-slate-400'}`}
                aria-label="Grid view"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => setViewType('list')}
                className={`p-2 transition-colors cursor-pointer rounded-none ${viewType === 'list' ? 'bg-slate-850 text-amber-500' : 'text-slate-600 hover:text-slate-400'}`}
                aria-label="List view"
              >
                <ListIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* LOADING STATE OR EMPTY MESSAGE */}
        {isLoading ? (
          <div className={`grid ${viewType === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
            {[...Array(6)].map((_, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-850 rounded-none overflow-hidden p-5 flex flex-col gap-4 animate-pulse">
                <div className="aspect-4/5 bg-slate-950 rounded-none w-full" />
                <div className="h-3 bg-slate-800 rounded-none w-1/3" />
                <div className="h-4 bg-slate-800 rounded-none w-3/4" />
                <div className="flex justify-between items-center pt-2">
                  <div className="h-4 bg-slate-800 rounded-none w-1/4" />
                  <div className="h-3 bg-slate-800 rounded-none w-10" />
                </div>
              </div>
            ))}
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-none p-16 text-center flex flex-col items-center gap-4">
            <span className="text-4xl text-amber-500 italic font-serif">A</span>
            <h3 className="text-base font-serif italic text-slate-200">No Requisite Assets Match</h3>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              We did not find any registered items matching your inquiry. Try adjusting category sectors, value thresholds, or query keys.
            </p>
            <button 
              onClick={() => {
                setCategories(['Timepieces', 'Leather Goods', 'Fine Jewelry', 'Accessories', 'Fashion', 'Beauty']);
                setPriceRange([50, 5000]);
                setRatingFilter(4);
                setInStockOnly(false);
                setSearchQuery('');
              }}
              className="bg-amber-500 text-slate-950 text-xs px-6 py-2.5 rounded-none tracking-widest font-bold cursor-pointer hover:bg-amber-400"
            >
              Reset Private Ledger
            </button>
          </div>
        ) : (
          /* PRODUCTS CONTAINER GRID/LIST LAYOUT */
          <div className={`grid ${viewType === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
            {visibleProducts.map((p, idx) => {
              const isLiked = likedMap[p.id] || false;
              if (viewType === 'list') {
                return (
                  <motion.article 
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    onClick={() => handleProductClick(p.id)}
                    className="group bg-slate-900 border border-slate-800 rounded-none overflow-hidden hover:border-amber-500/40 hover:shadow-[0_8px_30px_rgba(197,160,89,0.06)] transition-all cursor-pointer flex flex-col sm:flex-row p-4 gap-6 items-center"
                  >
                    <div className="relative w-full sm:w-40 aspect-square sm:aspect-4/5 bg-slate-900 rounded-none overflow-hidden shrink-0 border border-slate-950">
                      {p.isNew && (
                        <span className="absolute top-2 left-2 bg-amber-500 text-slate-950 font-mono text-[9px] tracking-wider font-bold px-1.5 py-0.5 rounded-none z-10">NEW</span>
                      )}
                      <img 
                        alt={p.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" 
                        referrerPolicy="no-referrer"
                        src={p.image} 
                      />
                    </div>
                    <div className="grow flex flex-col gap-2 justify-between h-full py-2 w-full">
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase">{p.sku}</span>
                          <button 
                            onClick={(e) => toggleLike(e, p.id)}
                            className="text-slate-650 hover:text-amber-500 transition-colors cursor-pointer"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-amber-500 text-amber-500' : ''}`} />
                          </button>
                        </div>
                        <h4 className="font-serif text-lg font-normal text-slate-200 group-hover:text-amber-500 transition-colors mt-1">
                          {p.name}
                        </h4>
                        <p className="font-sans text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                          {p.description}
                        </p>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-slate-800/40 mt-2">
                        <span className="font-mono text-sm font-bold text-amber-500">${p.price.toFixed(2)}</span>
                        <div className="flex items-center gap-1 font-mono text-[10px] text-slate-500">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          <span>{p.rating}</span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              // Standard Grid View
              return (
                <motion.article 
                  key={p.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => handleProductClick(p.id)}
                  className="group bg-slate-900 border border-slate-800 rounded-none overflow-hidden hover:border-amber-500/40 hover:shadow-[0_12px_40px_rgba(197,160,89,0.08)] transition-all duration-250 cursor-pointer flex flex-col h-full"
                >
                  <div className="relative aspect-4/5 bg-slate-950 overflow-hidden rounded-none">
                    {p.isNew && (
                      <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-mono text-[9px] tracking-wider font-bold px-2 py-0.5 rounded-none">NEW</span>
                    )}
                    {p.isLimited && (
                      <span className="absolute top-3 left-3 bg-rose-500/90 border border-slate-805 text-white font-mono text-[9px] tracking-wider font-bold px-2 py-0.5 rounded-none">LIMITED</span>
                    )}
                    <button 
                      onClick={(e) => toggleLike(e, p.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-none border border-slate-800 bg-slate-950/60 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors cursor-pointer"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                    <img 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" 
                      referrerPolicy="no-referrer"
                      src={p.image} 
                    />
                  </div>
                  <div className="p-5 flex flex-col justify-between grow gap-4">
                    <div>
                      <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase">{p.category}</span>
                      <h4 className="font-serif text-base font-normal text-slate-200 mt-1 line-clamp-2 leading-snug group-hover:text-amber-500 transition-colors">
                        {p.name}
                      </h4>
                    </div>
                    <div className="flex items-end justify-between pt-3 border-t border-slate-800/50">
                      <span className="font-mono text-sm font-bold text-amber-500">${p.price.toFixed(2)}</span>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                        <Star className="w-3 h-3 fill-amber-550 text-amber-500" />
                        <span>{p.rating}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )
      }

      {/* Load More Button or Skeletons */}
      {!isLoading && visibleProducts.length < sortedProducts.length && (
        <div className="w-full flex justify-center pt-8 mt-4 border-t border-slate-800/40">
          <button 
            onClick={() => setLimit(prev => prev + 6)}
            className="bg-transparent border border-slate-850 text-slate-400 hover:border-amber-500 hover:text-amber-500 font-sans font-bold py-3.5 px-8 rounded-none transition-all active:scale-98 cursor-pointer text-xs uppercase tracking-widest"
          >
            Load More Allocations
          </button>
        </div>
      )}

      </section>

    </div>
  );
};
