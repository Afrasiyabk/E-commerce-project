import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { products } from '../data';
import { 
  Sparkles, 
  ArrowRight, 
  Star, 
  Heart, 
  Check, 
  Laptop, 
  Sparkle, 
  ShoppingBag, 
  Eye, 
  HelpCircle,
  Clock,
  Briefcase,
  Gem,
  Shirt,
  ShieldCheck,
  Scissors,
  Truck
} from 'lucide-react';
import { motion } from 'motion/react';
// @ts-expect-error - Vite resolves PNG assets statically
import luxuryCollectionStillLife from '../assets/images/luxury_collection_still_life_1780806865111.png';

// Help map standard category labels to Lucide Icons
const CategoryIcon: React.FC<{ label: string }> = ({ label }) => {
  switch (label.toLowerCase()) {
    case 'timepieces':
      return <Clock className="w-6 h-6 text-amber-500" />;
    case 'leather goods':
      return <Briefcase className="w-6 h-6 text-amber-500" />;
    case 'fine jewelry':
      return <Gem className="w-6 h-6 text-amber-500" />;
    case 'accessories':
      return <Sparkle className="w-6 h-6 text-amber-500" />;
    case 'fashion':
      return <Shirt className="w-6 h-6 text-amber-500" />;
    case 'beauty':
      return <Sparkles className="w-6 h-6 text-amber-500" />;
    default:
      return <Sparkles className="w-6 h-6 text-amber-500" />;
  }
};

export const HomeScreen: React.FC = () => {
  const { setPage, setSelectedProductId, addToCart, setCategories, cart } = useApp();
  const [countdown, setCountdown] = useState({ hours: 12, minutes: 45, seconds: 30 });
  const [likedProducts, setLikedProducts] = useState<Record<string, boolean>>({});
  const [activePillar, setActivePillar] = useState<number>(0);

  // Decrease countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset just for preview continuity
          return { hours: 12, minutes: 45, seconds: 30 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter featured list
  const featured = products.filter(p => ['elc-2094', 'aud-102x', 'acc-5521', 'fwr-880m'].includes(p.id));

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setPage('details');
  };

  const handleCategoryClick = (catName: string) => {
    setCategories([catName]);
    setPage('collections');
  };

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setLikedProducts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex-grow w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden w-full max-w-7xl mx-auto py-24 md:py-32 px-8 md:px-12 min-h-[500px] md:min-h-[620px] flex items-center bg-slate-950 border-b border-slate-900">
        {/* Background product showcase with right alignment */}
        <div className="absolute inset-0 w-full h-full z-0 block">
          <img 
            alt="Curated premium luxury collection showcase" 
            className="object-cover w-full h-full object-right scale-100 transition-transform duration-10000 ease-out hover:scale-105" 
            referrerPolicy="no-referrer"
            src={luxuryCollectionStillLife}
          />
        </div>

        {/* Luminous/Moody Linear Gradients over the image:
            - Left side is solid black-slate so the text content is perfectly readable.
            - Transitions smoothly to transparent on the far right to let key products show elegantly. */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 md:via-slate-950/70 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40 z-10 pointer-events-none" />

        {/* Hero Content aligned left */}
        <div className="w-full md:w-3/5 flex flex-col items-start gap-6 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 bg-amber-550/10 border border-amber-500/20 px-3 py-1 text-slate-100"
          >
            <Sparkle className="w-3.5 h-3.5 text-amber-500 fill-amber-500/30" />
            <span className="text-[9px] uppercase font-mono tracking-[0.2em] text-amber-500 font-bold">PRIVATE REQUISITION RESERVE</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-[54px] italic font-normal text-slate-200 leading-[1.1] tracking-wide max-w-xl"
          >
            Acquire Precision.<br />Preserve Heritage.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-slate-400 leading-relaxed max-w-lg"
          >
            Experience the pinnacle of curated legacy. Refined haute horology, exquisite leather goods, and high-fidelity acoustics meet in single-batch private collections.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto"
          >
            <button 
              onClick={() => setPage('collections')}
              className="w-full sm:w-auto bg-amber-500 text-slate-950 px-8 py-3.5 rounded-none font-sans text-xs uppercase tracking-widest font-bold hover:bg-amber-400 active:translate-y-0.5 transition-all cursor-pointer"
            >
              Acquire Catalog
            </button>
            <button 
              onClick={() => setPage('collections')}
              className="w-full sm:w-auto border border-slate-800 text-slate-400 bg-slate-950/45 backdrop-blur-sm px-8 py-3.5 rounded-none font-sans text-xs uppercase tracking-widest font-bold hover:border-amber-500 hover:text-amber-500 transition-all cursor-pointer"
            >
              View Reserve
            </button>
          </motion.div>
        </div>

        {/* Discreet tag indicator at the bottom right */}
        <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-none text-[8px] font-mono tracking-widest border border-slate-850 text-amber-500/80 z-20 pointer-events-none select-none">
          COLLECTION_INDEX_V1
        </div>
      </section>

      {/* Grid Categories Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {['Timepieces', 'Leather Goods', 'Fine Jewelry', 'Accessories', 'Fashion', 'Beauty'].map((cat, idx) => (
            <motion.div 
              key={cat}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -4, borderColor: '#c5a059' }}
              onClick={() => handleCategoryClick(cat)}
              className="bg-slate-900 border border-slate-800 rounded-none p-6 flex flex-col items-center justify-center gap-3 transition-all duration-200 cursor-pointer group hover:shadow-[0_8px_30px_rgba(197,160,89,0.06)]"
            >
              <CategoryIcon label={cat} />
              <span className="font-sans text-xs uppercase tracking-wider text-slate-400 group-hover:text-amber-500 transition-colors">{cat}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 border-b border-slate-800 pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.25em]">Curated Allocations</span>
            <h2 className="font-serif text-3xl sm:text-4xl italic text-slate-200">The Private Portfolio</h2>
          </div>
          <button 
            onClick={() => setPage('collections')}
            className="text-xs uppercase tracking-[0.15em] font-bold text-amber-500 hover:text-amber-400 flex items-center gap-2 group transition-all cursor-pointer"
          >
            Acquire More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p, idx) => {
            const isLiked = likedProducts[p.id] || false;
            return (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => handleProductClick(p.id)}
                className="bg-slate-900 border border-slate-800 rounded-none overflow-hidden group hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_12px_40px_rgba(197,160,89,0.08)] transition-all duration-200 cursor-pointer flex flex-col h-full"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-950 rounded-none">
                  {p.isNew && (
                    <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 font-mono text-[9px] tracking-wider font-bold px-2 py-0.5 rounded-none z-10">
                      NEW
                    </span>
                  )}
                  <button 
                    onClick={(e) => toggleLike(e, p.id)}
                    className="absolute top-4 right-4 text-slate-500 hover:text-amber-500 z-10 transition-colors p-1.5 rounded-none bg-slate-950/60 backdrop-blur-sm hover:bg-slate-955 cursor-pointer border border-slate-800"
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                  <img 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                    src={p.image} 
                  />
                </div>
                
                <div className="p-5 flex flex-col gap-2 flex-grow justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase">{p.sku}</span>
                    <h3 className="font-serif text-base font-normal text-slate-200 group-hover:text-amber-500 transition-colors mt-1">
                      {p.name}
                    </h3>
                  </div>
                  <div className="flex justify-between items-end pt-3 border-t border-slate-800/50">
                    <p className="font-mono text-sm font-bold text-amber-500">
                      ${p.price.toFixed(2)}
                    </p>
                    <span className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {p.rating}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 2 NEW HOME SECTION A: The Atelier Seasonal Capsule */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-t border-slate-900 mt-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="flex flex-col gap-1 max-w-xl">
            <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.25em]">Atelier Release</span>
            <h2 className="font-serif text-3xl sm:text-4xl italic text-slate-200 font-normal">The Season II Capsule</h2>
            <p className="font-sans text-xs text-slate-550 mt-2 leading-relaxed">
              Explore our freshly allocated Haute Couture apparel, hand-welted leather boots, and rare boutique beauty fragrances. Each engineered to synthesize modern luxury with absolute pedigree.
            </p>
          </div>
          <button 
            onClick={() => {
              setCategories(['Fashion', 'Beauty']);
              setPage('collections');
            }}
            className="self-start md:self-auto text-xs uppercase tracking-[0.15em] font-bold text-amber-500 hover:text-amber-400 flex items-center gap-2 group transition-all cursor-pointer"
          >
            Explore Capsule <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.filter(p => ['fsh-coat', 'bty-oud', 'sho-boot'].includes(p.id)).map((p, idx) => {
            const isLiked = likedProducts[p.id] || false;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onClick={() => handleProductClick(p.id)}
                className="bg-slate-900 border border-slate-800 rounded-none overflow-hidden group hover:border-amber-500/40 transition-all duration-200 cursor-pointer flex flex-col h-full hover:shadow-[0_12px_45px_rgba(197,160,89,0.06)]"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-950 rounded-none">
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    <span className="bg-slate-900/90 border border-slate-800 text-amber-500 font-mono text-[8px] tracking-wider font-bold px-2 py-0.5 rounded-none uppercase">
                      {p.category}
                    </span>
                  </div>
                  <button 
                    onClick={(e) => toggleLike(e, p.id)}
                    className="absolute top-4 right-4 text-slate-500 hover:text-amber-500 z-10 transition-colors p-1.5 rounded-none bg-slate-950/60 backdrop-blur-sm border border-slate-850 cursor-pointer"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                  <img 
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    src={p.image}
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-grow justify-between bg-gradient-to-b from-slate-900 to-slate-950">
                  <div>
                    <span className="font-mono text-[9px] text-slate-600 tracking-widest uppercase">{p.sku}</span>
                    <h3 className="font-serif text-lg font-normal text-slate-200 group-hover:text-amber-500 transition-colors mt-1">
                      {p.name}
                    </h3>
                    <p className="text-slate-500 font-sans text-xs mt-2 line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-end pt-4 border-t border-slate-850 mt-4">
                    <p className="font-mono text-base font-bold text-amber-500">
                      ${p.price.toFixed(2)}
                    </p>
                    <span className="flex items-center gap-1 text-[10px] text-slate-655 font-mono">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {p.rating}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Summer Sale Section */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-none p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 hover:shadow-[0_8px_30px_rgba(197,160,89,0.04)] group">
          {/* Subtle luminous border representation */}
          <div className="absolute inset-0 border border-transparent transition-colors duration-200 group-hover:border-amber-500/20 rounded-none pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-3 text-center md:text-left">
            <motion.h2 
              className="font-serif text-3xl md:text-4xl text-slate-200 italic font-normal tracking-wide"
            >
              The Golden Era Clearance
            </motion.h2>
            <p className="font-sans text-xs text-slate-500 max-w-lg">
              Up to <span className="text-amber-500 font-bold">40% value alignment</span> applied on selected pieces from our private ledger. Complimented by global express priority shipping.
            </p>
          </div>

          <div className="relative z-10 flex gap-6 items-center">
            <div className="flex flex-col items-center">
              <span className="font-mono text-3xl font-light text-amber-500">
                {String(countdown.hours).padStart(2, '0')}
              </span>
              <span className="font-mono text-[9px] text-slate-650 mt-1 uppercase tracking-widest">HOURS</span>
            </div>
            <span className="font-mono text-xl text-slate-800">:</span>
            <div className="flex flex-col items-center">
              <span className="font-mono text-3xl font-light text-amber-500">
                {String(countdown.minutes).padStart(2, '0')}
              </span>
              <span className="font-mono text-[9px] text-slate-650 mt-1 uppercase tracking-widest">MINS</span>
            </div>
            <span className="font-mono text-xl text-slate-800">:</span>
            <div className="flex flex-col items-center">
              <span className="font-mono text-3xl font-light text-amber-500">
                {String(countdown.seconds).padStart(2, '0')}
              </span>
              <span className="font-mono text-[9px] text-slate-650 mt-1 uppercase tracking-widest">SECS</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2 NEW HOME SECTION B: Interactive Legacy Pillars */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-t border-slate-900 mt-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.25em]">Bespoke Operations</span>
          <h2 className="font-serif text-3xl sm:text-4xl italic text-slate-200 mt-2 font-normal">The Philosophy of Curation</h2>
          <p className="font-sans text-xs text-slate-550 mt-3 leading-relaxed">
            Every Luxe product must answer the call of perfect execution. Our three foundational covenants guarantee absolute sovereign satisfaction from sourcing to packaging.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Pillar selector tabs */}
          <div className="w-full lg:w-2/5 flex flex-col gap-4">
            {[
              {
                title: 'Authentic Registry',
                desc: 'Raw material spectrographic and batch verification.',
                icon: ShieldCheck
              },
              {
                title: 'Bespoke Fitment',
                desc: 'Garments and footwear matched perfectly to custom physical indicators.',
                icon: Scissors
              },
              {
                title: 'Direct Sovereign Care',
                desc: 'Climate-controlled, armored packaging, dispatched via white-glove couriers.',
                icon: Truck
              }
            ].map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <button
                  key={index}
                  onClick={() => setActivePillar(index)}
                  className={`w-full text-left p-5 border transition-all rounded-none flex items-start gap-4 cursor-pointer relative overflow-hidden group ${
                    activePillar === index 
                      ? 'bg-slate-900 border-amber-500/50 shadow-[0_4px_20px_rgba(197,160,89,0.03)]' 
                      : 'bg-transparent border-slate-850 hover:border-slate-750'
                  }`}
                >
                  <div className={`p-2 border rounded-none shrink-0 ${
                    activePillar === index ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-slate-950 border-slate-850 text-slate-500 group-hover:text-amber-500/60'
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className={`font-serif text-base transition-colors ${
                      activePillar === index ? 'text-amber-500 font-semibold italic' : 'text-slate-350 group-hover:text-slate-200'
                    }`}>
                      {pillar.title}
                    </h4>
                    <p className="text-slate-500 text-[11px] font-sans mt-1 leading-snug">
                      {pillar.desc}
                    </p>
                  </div>
                  {activePillar === index && (
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-amber-500" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive display panel with state changes */}
          <div className="w-full lg:w-3/5 bg-slate-900 border border-slate-800 p-8 md:p-12 relative overflow-hidden flex flex-col justify-center min-h-[340px] bg-gradient-to-tr from-slate-900 to-slate-950">
            {/* Visual ambient graphic circles inside the panel */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-amber-500/5 to-transparent blur-3xl pointer-events-none" />
            
            <div>
              {activePillar === 0 && (
                <motion.div
                  key="pillar-0"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-4 relative z-10"
                >
                  <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.2em] font-bold">COVENANT_I_ORIGINS</span>
                  <h3 className="font-serif text-2xl italic text-slate-200 leading-snug">
                    Uncompromised Pedigree
                  </h3>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    We maintain an rigorous authentication lineage that traces every raw ingredient—from full-grain Tuscan leather hide to Swiss gears—from its source refinery. Every item undergoes independent, dual-inspector evaluation to yield a digitally-backed certificate of origin archived on our global private registry.
                  </p>
                  <div className="flex gap-8 pt-4 border-t border-slate-850 font-mono text-[10px] text-slate-500">
                    <div>
                      <p className="text-amber-500 font-bold text-lg leading-none">100%</p>
                      <p className="mt-1 tracking-wider uppercase text-slate-600">Authentic Registry</p>
                    </div>
                    <div>
                      <p className="text-slate-350 font-bold text-lg leading-none">Dual</p>
                      <p className="mt-1 tracking-wider uppercase text-slate-600">Inspector Clearance</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activePillar === 1 && (
                <motion.div
                  key="pillar-1"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-4 relative z-10"
                >
                  <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.2em] font-bold">COVENANT_II_FITMENT</span>
                  <h3 className="font-serif text-2xl italic text-slate-200 leading-snug">
                    The Architecture of Tailoring
                  </h3>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    Our high-end fashion outerwear and custom loafers transcend mass production. Using responsive sizing telemetry combined with bespoke fabric-tension algorithms, we calibrate shoulder alignments and foot-bed contours to map perfectly to your measurements. The result is clothing and footwear that behaves like an elegant extension of self.
                  </p>
                  <div className="flex gap-8 pt-4 border-t border-slate-850 font-mono text-[10px] text-slate-500">
                    <div>
                      <p className="text-amber-500 font-bold text-lg leading-none">0.1mm</p>
                      <p className="mt-1 tracking-wider uppercase text-slate-600">Contour Tolerances</p>
                    </div>
                    <div>
                      <p className="text-slate-350 font-bold text-lg leading-none">Custom</p>
                      <p className="mt-1 tracking-wider uppercase text-slate-600">Sizing Telemetry</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activePillar === 2 && (
                <motion.div
                  key="pillar-2"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-4 relative z-10"
                >
                  <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.2em] font-bold">COVENANT_III_LOGISTICS</span>
                  <h3 className="font-serif text-2xl italic text-slate-200 leading-snug">
                    Armored White-Glove Transit
                  </h3>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    A precious transaction demands pristine delivery. All custom watches, boutique fine fragrances, and leather trunks are shipped wrapped inside our air-cushioned, climate-controlled, vacuum-sealed packaging matrices. Guided safely from our private vaults via signature global priority white-glove transport, straight to your doorstep.
                  </p>
                  <div className="flex gap-8 pt-4 border-t border-slate-850 font-mono text-[10px] text-slate-500">
                    <div>
                      <p className="text-amber-500 font-bold text-lg leading-none">Priority</p>
                      <p className="mt-1 tracking-wider uppercase text-slate-600">Courier Routing</p>
                    </div>
                    <div>
                      <p className="text-slate-350 font-bold text-lg leading-none">Climate</p>
                      <p className="mt-1 tracking-wider uppercase text-slate-600">Seal Protected</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Join the Elite Banner */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-none p-10 md:p-14 text-center flex flex-col items-center gap-4 bg-gradient-to-b from-slate-900 to-slate-950 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
          <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.25em]">Exclusive Invitation</span>
          <h2 className="font-serif text-3xl sm:text-4xl italic text-slate-200 font-normal">Onyx Tier Membership</h2>
          <p className="font-sans text-xs text-slate-500 max-w-md leading-relaxed">
            Register your credentials in our private registry to obtain immediate priority allocation notifications, customized bespoke advisory services, and access to limited collections.
          </p>
          <button 
            onClick={() => {
              // Smooth scroll to bottom footer form
              const footerEmail = document.querySelector('footer input[type="email"]');
              if (footerEmail) {
                footerEmail.scrollIntoView({ behavior: 'smooth' });
                (footerEmail as HTMLInputElement).focus();
              }
            }}
            className="mt-4 bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-amber-400 active:translate-y-0.5 transition-all cursor-pointer rounded-none border border-amber-500"
          >
            Enter your credentials
          </button>
        </div>
      </section>
    </div>
  );
};
