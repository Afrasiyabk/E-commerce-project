import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ShieldCheck, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setPage, newsletterEmail, setNewsletterEmail } = useApp();
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-slate-950 border-t-4 border-amber-500 w-full hover:opacity-100 transition-opacity">
      <div className="max-w-7xl mx-auto py-16 px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Information */}
        <div className="flex flex-col gap-4">
          <span className="text-lg font-bold font-sans tracking-wide text-amber-500">
            LUXE COMMERCE
          </span>
          <p className="font-sans text-xs leading-relaxed text-slate-400">
            Elevating the standard of digital retail through precision engineering, curated craftsmanship, and unparalleled modular aesthetics.
          </p>
          <span className="font-mono text-[11px] text-slate-500">
            © 2026 LUXE PRESTIGE. All rights reserved.
          </span>
        </div>

        {/* Categories / Navigation Links */}
        <div className="flex flex-col gap-4">
          <span className="font-sans text-sm font-bold text-slate-200">Company</span>
          <div className="flex flex-col gap-2 font-sans text-xs text-slate-400">
            <button 
              onClick={() => setPage('home')}
              className="text-left hover:text-amber-400 transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button 
              onClick={() => setPage('collections')}
              className="text-left hover:text-amber-400 transition-colors cursor-pointer"
            >
              Careers
            </button>
            <button 
              onClick={() => setPage('collections')}
              className="text-left hover:text-amber-400 transition-colors cursor-pointer"
            >
              Corporate Heritage
            </button>
          </div>
        </div>

        {/* Support Links */}
        <div className="flex flex-col gap-4">
          <span className="font-sans text-sm font-bold text-slate-200">Support</span>
          <div className="flex flex-col gap-2 font-sans text-xs text-slate-400">
            <button 
              onClick={() => setPage('collections')}
              className="text-left hover:text-amber-400 transition-colors cursor-pointer"
            >
              Shipping & Returns Policy
            </button>
            <button 
              onClick={() => setPage('collections')}
              className="text-left hover:text-amber-400 transition-colors cursor-pointer"
            >
              Contact Support
            </button>
            <button 
              onClick={() => setPage('collections')}
              className="text-left hover:text-amber-400 transition-colors cursor-pointer"
            >
              Privacy Settings
            </button>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="flex flex-col gap-4">
          <span className="font-sans text-sm font-bold text-slate-200">Insider Club</span>
          <p className="font-sans text-xs text-slate-400 leading-relaxed">
            Subscribe to receive exclusive offers, limited edition alerts, and curated luxury telemetry.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 w-full mt-1">
            <input 
              type="email" 
              placeholder="Your email address" 
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-grow bg-slate-900 border border-slate-800 text-slate-200 text-xs px-3 py-2 rounded-md focus:outline-none focus:border-amber-500 transition-all font-sans placeholder:text-slate-600"
              required 
            />
            <button 
              type="submit" 
              className={`bg-amber-500 font-bold px-4 py-2 text-xs rounded-md text-slate-950 transition-all ${subscribed ? 'bg-emerald-500 text-white' : 'hover:brightness-110 active:scale-95'} flex items-center justify-center`}
            >
              {subscribed ? <Check className="w-4 h-4" /> : 'Join'}
            </button>
          </form>
          {subscribed && (
            <p className="text-[10px] text-emerald-400 font-sans flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Checked! Welcome to the elite.
            </p>
          )}
        </div>

      </div>
    </footer>
  );
};
