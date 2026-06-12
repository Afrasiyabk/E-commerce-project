import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { products } from '../data';
import { ShieldCheck, ArrowRight, ArrowLeft, Mail, MapPin, CreditCard, Clock, Check, Star, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutScreen: React.FC = () => {
  const {
    page,
    setPage,
    cart,
    clearCart,
    shippingDetails,
    updateShippingDetails,
    paymentDetails,
    updatePaymentDetails,
    getCartSubtotal,
    getCartTax,
    getCartTotal
  } = useApp();

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [orderId, setOrderId] = useState('');
  const [selectedDelivery, setSelectedDelivery] = useState<'standard' | 'express' | 'overnight'>('standard');
  const [selectedProcessor, setSelectedProcessor] = useState<'card' | 'paypal' | 'gplay'>('card');

  const subtotal = getCartSubtotal();
  const tax = getCartTax();
  
  // Calculate delivery fee
  const deliveryFee = selectedDelivery === 'overnight' ? 35.00 : selectedDelivery === 'express' ? 15.00 : 0.00;
  const deliveryLabel = selectedDelivery === 'overnight' ? 'Overnight Delivery' : selectedDelivery === 'express' ? 'Express Delivery' : 'Standard Delivery';
  const deliveryEstimated = selectedDelivery === 'overnight' ? 'Tomorrow Morning' : selectedDelivery === 'express' ? '1-2 Business Days' : '3-5 Business Days';

  const total = subtotal + tax + deliveryFee;

  const validateShipping = () => {
    const errors: Record<string, string> = {};
    if (!shippingDetails.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!shippingDetails.email.trim() || !shippingDetails.email.includes('@')) errors.email = 'Valid Email is required';
    if (!shippingDetails.addressLine1.trim()) errors.addressLine1 = 'Address Line 1 is required';
    if (!shippingDetails.city.trim()) errors.city = 'City is required';
    if (!shippingDetails.state.trim()) errors.state = 'State is required';
    if (!shippingDetails.zipCode.trim()) errors.zipCode = 'ZIP is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validatePayment = () => {
    const errors: Record<string, string> = {};
    if (selectedProcessor === 'card') {
      if (!paymentDetails.cardNumber.trim()) errors.cardNumber = 'Card number is required';
      if (!paymentDetails.expiry.trim() || !paymentDetails.expiry.includes('/')) errors.expiry = 'MM/YY required';
      if (!paymentDetails.cvv.trim() || paymentDetails.cvv.length < 3) errors.cvv = 'Valid CVV required';
      if (!paymentDetails.nameOnCard.trim()) errors.nameOnCard = 'Cardholder name required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleGoToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) {
      updateShippingDetails({ deliveryMethodId: selectedDelivery });
      setPage('payment');
    }
  };

  const handleGoToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (validatePayment()) {
      setPage('review');
    }
  };

  const handlePlaceOrder = () => {
    const generatedOrderNum = `LX-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedOrderNum);
    setPage('success');
    // Clear cart item data on success
    setTimeout(() => {
      clearCart();
    }, 100);
  };

  if (page === 'success') {
    return (
      <div className="flex-grow w-full max-w-xl mx-auto px-6 py-20 text-center flex flex-col items-center gap-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="w-16 h-16 bg-emerald-500/10 border border-emerald-500 rounded-none flex items-center justify-center text-emerald-500"
        >
          <CheckCircle className="w-8 h-8" />
        </motion.div>
        
        <h1 className="font-serif text-2xl sm:text-3xl italic font-normal text-slate-200">Requisition Successful</h1>
        <p className="font-sans text-xs text-slate-500 leading-relaxed max-w-md">
          Thank you for choosing our private register. Your prestigious parcel is being audited and wrapped for elite courier dispatch.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-none p-6 w-full flex flex-col gap-3 text-left font-sans text-xs">
          <div className="flex justify-between pb-2 border-b border-slate-800">
            <span className="text-slate-550 italic font-serif">Consignment Code:</span>
            <span className="font-mono text-amber-500 font-bold">{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-550 italic font-serif">Arrive Transit:</span>
            <span className="text-slate-350 font-bold">{deliveryLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-550 italic font-serif">Expected Arrival:</span>
            <span className="text-slate-350 font-bold">{deliveryEstimated}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-800 text-xs">
            <span className="text-slate-305 italic font-serif">Billed Amount:</span>
            <span className="font-mono text-amber-500 font-extrabold">${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>
        </div>

        <button 
          onClick={() => {
            setPage('home');
          }}
          className="mt-4 bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold px-10 py-3.5 rounded-none transition-all cursor-pointer hover:bg-amber-400"
        >
          Return to Registry
        </button>
      </div>
    );
  }

  // Common Right side order summary card
  const orderSummaryPanel = (
    <div className="bg-slate-900 border border-slate-800 rounded-none p-6 shadow-lg flex flex-col gap-6 sticky top-28">
      <h3 className="font-serif text-base italic font-normal text-slate-200 border-b border-slate-800 pb-3">Ledger Summary</h3>
      
      {/* Cart item elements inside scroll view */}
      <div className="flex flex-col gap-4 max-h-56 overflow-y-auto pr-1">
        {cart.map((item, idx) => (
          <div key={idx} className="flex gap-4 items-center">
            <div className="w-12 h-14 rounded-none bg-slate-950 overflow-hidden flex-shrink-0 border border-slate-800">
              <img 
                alt={item.product.name} 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
                src={item.product.image} 
              />
            </div>
            <div className="flex-grow min-w-0">
              <h4 className="font-serif text-sm font-normal text-slate-300 truncate">{item.product.name}</h4>
              <p className="font-mono text-[9px] text-slate-550 mt-0.5">Allocations: {item.quantity}</p>
            </div>
            <span className="font-mono text-xs text-slate-400">${(item.product.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 pt-4 border-t border-slate-800 text-xs font-sans text-slate-500">
        <div className="flex justify-between">
          <span>Asset Value</span>
          <span className="font-mono text-slate-300">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
        </div>
        <div className="flex justify-between">
          <span>Transit Tariff</span>
          <span className="font-mono text-slate-300">
            {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Assigned Tax</span>
          <span className="font-mono text-slate-300">${tax.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
        </div>
      </div>

      <div className="flex justify-between items-end pt-4 border-t border-slate-800">
        <span className="font-serif text-sm italic text-slate-250">Consignment Value</span>
        <span className="font-mono text-xl font-bold text-amber-500">${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
      </div>
    </div>
  );

  return (
    <div className="flex-grow w-full max-w-7xl mx-auto px-6 py-8">
      
      {/* Dynamic Multi-Step indicators header */}
      <div className="mb-12 max-w-3xl mx-auto flex items-center justify-between relative select-none">
        <div className="absolute left-0 top-1/2 w-full h-px bg-slate-800 -z-10 transform -translate-y-1/2" />
        
        {/* Step 1: Shipping */}
        <div 
          onClick={() => { if (page === 'payment' || page === 'review') setPage('shipping'); }}
          className={`flex flex-col items-center gap-2 bg-slate-950 px-4 cursor-pointer ${page === 'shipping' ? 'text-amber-500' : 'text-slate-500'}`}
        >
          <div className={`w-8 h-8 rounded-none flex items-center justify-center font-bold text-xs border ${page === 'shipping' ? 'border-amber-500 bg-amber-500/10' : 'border-slate-800 bg-slate-900'}`}>
            {page !== 'shipping' ? '✓' : '1'}
          </div>
          <span className="font-sans text-[9px] uppercase font-bold tracking-[0.15em]">Transit</span>
        </div>

        {/* Step 2: Payment */}
        <div 
          onClick={() => { if (page === 'review') setPage('payment'); }}
          className={`flex flex-col items-center gap-2 bg-slate-950 px-4 ${page === 'payment' ? 'text-amber-500' : 'text-slate-500'} ${page === 'shipping' ? 'pointer-events-none' : 'cursor-pointer'}`}
        >
          <div className={`w-8 h-8 rounded-none flex items-center justify-center font-bold text-xs border ${page === 'payment' ? 'border-amber-500 bg-amber-500/10' : page === 'review' ? 'border-slate-800 text-slate-400 bg-slate-900' : 'border-slate-800 bg-slate-900'}`}>
            {page === 'review' ? '✓' : '2'}
          </div>
          <span className="font-sans text-[9px] uppercase font-bold tracking-[0.15em]">Settlement</span>
        </div>

        {/* Step 3: Review */}
        <div className={`flex flex-col items-center gap-2 bg-slate-950 px-4 ${page === 'review' ? 'text-amber-500' : 'text-slate-500'} pointer-events-none`}>
          <div className={`w-8 h-8 rounded-none flex items-center justify-center font-bold text-xs border ${page === 'review' ? 'border-amber-500 bg-amber-500/10' : 'border-slate-800 bg-slate-900'}`}>
            3
          </div>
          <span className="font-sans text-[9px] uppercase font-bold tracking-[0.15em]">Approval</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: MODULE FORMS FLOW */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* STEP 1: SHIPPING FORM FIELD COMPILATION */}
          {page === 'shipping' && (
            <motion.form 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleGoToPayment} 
              className="flex flex-col gap-8"
            >
              <div>
                <h2 className="font-serif text-2xl italic font-normal text-slate-200 mb-6 font-normal">Location Information</h2>
                <div className="bg-slate-900 border border-slate-800 rounded-none p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div className="md:col-span-2">
                    <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Recipient Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      value={shippingDetails.fullName}
                      onChange={(e) => updateShippingDetails({ fullName: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-705"
                    />
                    {formErrors.fullName && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.fullName}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Contact Email</label>
                    <input 
                      type="email" 
                      placeholder="jane@example.com"
                      value={shippingDetails.email}
                      onChange={(e) => updateShippingDetails({ email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-705"
                    />
                    {formErrors.email && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.email}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Physical Address Line 1</label>
                    <input 
                      type="text" 
                      placeholder="123 Luxury Ave, Penthouse unit"
                      value={shippingDetails.addressLine1}
                      onChange={(e) => updateShippingDetails({ addressLine1: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-705"
                    />
                    {formErrors.addressLine1 && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.addressLine1}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Address Line 2 (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="Apt 4B, wing structure"
                      value={shippingDetails.addressLine2 || ''}
                      onChange={(e) => updateShippingDetails({ addressLine2: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-705"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">City</label>
                    <input 
                      type="text" 
                      placeholder="New York"
                      value={shippingDetails.city}
                      onChange={(e) => updateShippingDetails({ city: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-705"
                    />
                    {formErrors.city && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.city}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">State</label>
                      <input 
                        type="text" 
                        placeholder="NY"
                        value={shippingDetails.state}
                        onChange={(e) => updateShippingDetails({ state: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-705"
                      />
                      {formErrors.state && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.state}</p>}
                    </div>

                    <div>
                      <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">ZIP Code</label>
                      <input 
                        type="text" 
                        placeholder="10001"
                        value={shippingDetails.zipCode}
                        onChange={(e) => updateShippingDetails({ zipCode: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-705"
                      />
                      {formErrors.zipCode && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.zipCode}</p>}
                    </div>
                  </div>

                </div>
              </div>

              {/* Delivery method selector block (standard, premium express, overnight) */}
              <div>
                <h2 className="font-serif text-2xl italic font-normal text-slate-200 mb-6">Delivery Method</h2>
                <div className="flex flex-col gap-4">
                  
                  {/* Standard method option */}
                  <label className="cursor-pointer relative flex">
                    <input 
                      type="radio" 
                      name="delivery" 
                      checked={selectedDelivery === 'standard'} 
                      onChange={() => setSelectedDelivery('standard')}
                      className="sr-only" 
                    />
                    <div className={`w-full bg-slate-900 border rounded-none p-5 flex items-center justify-between transition-all ${selectedDelivery === 'standard' ? 'border-amber-500' : 'border-slate-800 hover:border-slate-700'}`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${selectedDelivery === 'standard' ? 'border-amber-500' : 'border-slate-700'}`}>
                          {selectedDelivery === 'standard' && <div className="w-2.5 h-2.5 rounded-none bg-amber-500" />}
                        </div>
                        <div>
                          <div className="font-serif text-base italic text-slate-200">Standard Freight</div>
                          <div className="font-sans text-xs text-slate-500">Arrives in 3-5 business days. Pure, secure transport.</div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-amber-500">Free</span>
                    </div>
                  </label>

                  {/* Express method option */}
                  <label className="cursor-pointer relative flex">
                    <input 
                      type="radio" 
                      name="delivery" 
                      checked={selectedDelivery === 'express'} 
                      onChange={() => setSelectedDelivery('express')}
                      className="sr-only" 
                    />
                    <div className={`w-full bg-slate-900 border rounded-none p-5 flex items-center justify-between transition-all ${selectedDelivery === 'express' ? 'border-amber-500' : 'border-slate-800 hover:border-slate-700'}`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${selectedDelivery === 'express' ? 'border-amber-500' : 'border-slate-700'}`}>
                          {selectedDelivery === 'express' && <div className="w-2.5 h-2.5 rounded-none bg-amber-500" />}
                        </div>
                        <div>
                          <div className="font-serif text-base italic text-slate-200">Express Courier Service</div>
                          <div className="font-sans text-xs text-slate-500">Arrives in 1-2 business days in velvet security package.</div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-amber-500">$15.00</span>
                    </div>
                  </label>

                  {/* Overnight method option */}
                  <label className="cursor-pointer relative flex">
                    <input 
                      type="radio" 
                      name="delivery" 
                      checked={selectedDelivery === 'overnight'} 
                      onChange={() => setSelectedDelivery('overnight')}
                      className="sr-only" 
                    />
                    <div className={`w-full bg-slate-900 border rounded-none p-5 flex items-center justify-between transition-all ${selectedDelivery === 'overnight' ? 'border-amber-500' : 'border-slate-800 hover:border-slate-700'}`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${selectedDelivery === 'overnight' ? 'border-amber-500' : 'border-slate-700'}`}>
                          {selectedDelivery === 'overnight' && <div className="w-2.5 h-2.5 rounded-none bg-amber-500" />}
                        </div>
                        <div>
                          <div className="font-serif text-base italic text-slate-200">Premium Urgent Overnight</div>
                          <div className="font-sans text-xs text-slate-500">Guaranteed dispatch for tomorrow. Certified signature checkout.</div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-amber-500">$35.00</span>
                    </div>
                  </label>

                </div>
              </div>

              {/* Form CTAs and back navigation */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <button 
                  type="button" 
                  onClick={() => setPage('cart')}
                  className="inline-flex items-center gap-2 text-slate-450 hover:text-amber-500 transition-colors cursor-pointer text-xs uppercase tracking-widest font-sans font-bold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to Cart
                </button>
                
                <button 
                  type="submit" 
                  className="bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded-none transition-all hover:bg-amber-400 flex items-center gap-1.5 cursor-pointer"
                >
                  Continue to Payment <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.form>
          )}

          {/* STEP 2: PAYMENT CRITERIA SECTION */}
          {page === 'payment' && (
            <motion.form 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleGoToReview} 
              className="flex flex-col gap-8"
            >
              <div>
                <h2 className="font-serif text-2xl italic font-normal text-slate-200 mb-6">Payment Settlement</h2>
                <div className="flex flex-col gap-4">
                  
                  {/* Credit Card selected block */}
                  <div className={`bg-slate-900 border rounded-none p-5 flex flex-col transition-all ${selectedProcessor === 'card' ? 'border-amber-500' : 'border-slate-800 hover:border-slate-700'}`}>
                    <div 
                      onClick={() => setSelectedProcessor('card')}
                      className="flex items-center justify-between cursor-pointer mb-5"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${selectedProcessor === 'card' ? 'border-amber-500' : 'border-slate-700'}`}>
                          {selectedProcessor === 'card' && <div className="w-2.5 h-2.5 rounded-none bg-amber-500" />}
                        </div>
                        <span className="font-serif text-base italic text-slate-200">Secure Vault Card</span>
                      </div>
                      <CreditCard className="w-4 h-4 text-slate-500" />
                    </div>

                    {selectedProcessor === 'card' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800/40 animate-in fade-in duration-200">
                        <div className="md:col-span-2">
                          <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Card Number</label>
                          <input 
                            type="text" 
                            placeholder="**** **** **** 4242"
                            value={paymentDetails.cardNumber}
                            onChange={(e) => updatePaymentDetails({ cardNumber: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-850 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-750"
                          />
                          {formErrors.cardNumber && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.cardNumber}</p>}
                        </div>

                        <div>
                          <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Expiry Date (MM/YY)</label>
                          <input 
                            type="text" 
                            placeholder="12/28"
                            maxLength={5}
                            value={paymentDetails.expiry}
                            onChange={(e) => updatePaymentDetails({ expiry: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-850 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-750"
                          />
                          {formErrors.expiry && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.expiry}</p>}
                        </div>

                        <div>
                          <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Security CVV (***)</label>
                          <input 
                            type="password" 
                            maxLength={4}
                            placeholder="***"
                            value={paymentDetails.cvv}
                            onChange={(e) => updatePaymentDetails({ cvv: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-850 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-755"
                          />
                          {formErrors.cvv && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.cvv}</p>}
                        </div>

                        <div className="md:col-span-2">
                          <label className="block font-sans text-[9px] uppercase text-slate-500 tracking-widest mb-2 font-bold">Name on Card Holder</label>
                          <input 
                            type="text" 
                            placeholder="ALEXANDER STERLING"
                            value={paymentDetails.nameOnCard}
                            onChange={(e) => updatePaymentDetails({ nameOnCard: e.target.value.toUpperCase() })}
                            className="w-full bg-slate-950 border border-slate-850 rounded-none py-2.5 px-4 text-xs text-slate-300 focus:outline-none focus:border-amber-500 placeholder:text-slate-755"
                          />
                          {formErrors.nameOnCard && <p className="text-[10px] text-rose-550 mt-1 font-mono">{formErrors.nameOnCard}</p>}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* PayPal alternative */}
                  <div 
                    onClick={() => setSelectedProcessor('paypal')}
                    className={`bg-slate-900 border rounded-none p-5 flex items-center justify-between cursor-pointer transition-all ${selectedProcessor === 'paypal' ? 'border-amber-500' : 'border-slate-800 hover:border-slate-700'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${selectedProcessor === 'paypal' ? 'border-amber-500' : 'border-slate-700'}`}>
                        {selectedProcessor === 'paypal' && <div className="w-2.5 h-2.5 rounded-none bg-amber-500" />}
                      </div>
                      <span className={`font-serif text-sm italic ${selectedProcessor === 'paypal' ? 'text-slate-100' : 'text-slate-400'}`}>PayPal Premium Billing</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-550 font-bold bg-slate-950/60 px-2.5 py-1 border border-slate-800">PayPal</span>
                  </div>

                  {/* Google Pay alternative */}
                  <div 
                    onClick={() => setSelectedProcessor('gplay')}
                    className={`bg-slate-900 border rounded-none p-5 flex items-center justify-between cursor-pointer transition-all ${selectedProcessor === 'gplay' ? 'border-amber-500' : 'border-slate-800 hover:border-slate-700'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${selectedProcessor === 'gplay' ? 'border-amber-500' : 'border-slate-700'}`}>
                        {selectedProcessor === 'gplay' && <div className="w-2.5 h-2.5 rounded-none bg-amber-500" />}
                      </div>
                      <span className={`font-serif text-sm italic ${selectedProcessor === 'gplay' ? 'text-slate-100' : 'text-slate-400'}`}>Google Pay Express Wallet</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-550 font-bold bg-slate-950/60 px-2.5 py-1 border border-slate-800">G Pay</span>
                  </div>

                </div>
              </div>

              {/* Matching Billing same as shipping toggle */}
              <div className="border-t border-slate-805 pt-6">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input 
                    type="checkbox"
                    checked={paymentDetails.billingSameAsShipping}
                    onChange={(e) => updatePaymentDetails({ billingSameAsShipping: e.target.checked })}
                    className="rounded-none border-slate-800 bg-slate-950 text-amber-500 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                  />
                  <div>
                    <span className="font-serif text-sm text-slate-200 group-hover:text-amber-500 transition-colors">Billing address matches transit details</span>
                    <p className="font-sans text-xs text-slate-500 mt-1">{shippingDetails.addressLine1}, {shippingDetails.city}, {shippingDetails.state} {shippingDetails.zipCode}</p>
                  </div>
                </label>
              </div>

              {/* Payment CTA actions */}
              <div className="pt-8 border-t border-slate-800 flex justify-between items-center">
                <button 
                  type="button" 
                  onClick={() => setPage('shipping')}
                  className="inline-flex items-center gap-2 text-slate-450 hover:text-amber-500 transition-colors cursor-pointer text-xs uppercase tracking-widest font-sans font-bold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to Transit Details
                </button>
                
                <button 
                  type="submit" 
                  className="bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded-none transition-all hover:bg-amber-400 flex items-center gap-1.5 cursor-pointer"
                >
                  Continue to Review <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.form>
          )}

          {/* STEP 3: REVIEW & PLACE ORDER GRID */}
          {page === 'review' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-6"
            >
              <h2 className="font-serif text-2xl italic font-normal text-slate-100 mb-2">Review Summary Ledger</h2>
              
              <div className="grid grid-cols-1 gap-6">

                {/* Shipping verification table */}
                <div className="bg-slate-900 border border-slate-800 rounded-none p-6 relative group">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-slate-800 group-hover:bg-amber-500 transition-colors" />
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-serif text-sm italic text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-amber-500" /> Shipping Destination Address
                    </h3>
                    <button 
                      onClick={() => setPage('shipping')}
                      className="text-[10px] font-sans font-bold text-amber-550 hover:text-amber-450 tracking-widest uppercase cursor-pointer"
                    >
                      EDIT
                    </button>
                  </div>
                  <div className="font-sans text-xs text-slate-450 space-y-1 pl-3.5 border-l border-slate-800">
                    <p className="text-slate-205 font-bold">{shippingDetails.fullName}</p>
                    <p>{shippingDetails.addressLine1} {shippingDetails.addressLine2 && `, ${shippingDetails.addressLine2}`}</p>
                    <p>{shippingDetails.city}, {shippingDetails.state} {shippingDetails.zipCode}</p>
                    <p className="pt-2 text-[10px] text-slate-600 font-mono">Channel Connection: {shippingDetails.email}</p>
                  </div>
                </div>

                {/* Delivery verification table */}
                <div className="bg-slate-900 border border-slate-800 rounded-none p-6 relative group">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-slate-800 group-hover:bg-amber-500 transition-colors" />
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-serif text-sm italic text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-amber-500" /> Carrier Mode Selected
                    </h3>
                    <button 
                      onClick={() => setPage('shipping')}
                      className="text-[10px] font-sans font-bold text-amber-550 hover:text-amber-450 tracking-widest uppercase cursor-pointer"
                    >
                      EDIT
                    </button>
                  </div>
                  <div className="font-sans text-xs text-slate-455 space-y-1 pl-3.5 border-l border-slate-800">
                    <p className="text-slate-205 font-bold">{deliveryLabel}</p>
                    <p>Estimated Arrival: <span className="font-bold text-amber-550">{deliveryEstimated}</span></p>
                    <p className="text-[9px] font-mono uppercase text-slate-600">Transit: Signature Guaranteed Audited</p>
                  </div>
                </div>

                {/* Payment verification table */}
                <div className="bg-slate-900 border border-slate-800 rounded-none p-6 relative group">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-slate-800 group-hover:bg-amber-500 transition-colors" />
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-serif text-sm italic text-slate-300 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 bg-amber-500" /> Confirmed Payment Channel
                    </h3>
                    <button 
                      onClick={() => setPage('payment')}
                      className="text-[10px] font-sans font-bold text-amber-550 hover:text-amber-450 tracking-widest uppercase cursor-pointer"
                    >
                      EDIT
                    </button>
                  </div>
                  <div className="font-sans text-xs text-slate-450 pl-3.5 border-l border-slate-800 flex items-center gap-4">
                    <div className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-none font-mono font-bold text-[9px] text-amber-500 uppercase">
                      {selectedProcessor === 'paypal' ? 'Paypal' : selectedProcessor === 'gplay' ? 'G Pay' : 'VISA'}
                    </div>
                    <div>
                      {selectedProcessor === 'card' ? (
                        <>
                          <p className="font-mono text-xs tracking-widest text-slate-205">•••• •••• •••• {paymentDetails.cardNumber.slice(-4) || '4242'}</p>
                          <p className="text-[9px] text-slate-600 font-mono">Expiry {paymentDetails.expiry} | Owner: {paymentDetails.nameOnCard}</p>
                        </>
                      ) : (
                        <p className="text-slate-250 italic">Linked Wallet Channel Activated</p>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Review CTAs */}
              <div className="pt-8 border-t border-slate-800 flex justify-between items-center">
                <button 
                  onClick={() => setPage('payment')}
                  className="inline-flex items-center gap-2 text-slate-450 hover:text-amber-500 transition-colors cursor-pointer text-xs uppercase tracking-widest font-sans font-bold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to Settlement
                </button>
                
                <button 
                  onClick={handlePlaceOrder}
                  className="bg-amber-500 text-slate-950 font-sans text-xs uppercase tracking-widest font-bold px-12 py-4 rounded-none transition-all hover:bg-amber-400 flex items-center gap-1.5 cursor-pointer hover:scale-101 shrink-0"
                >
                  Confirm Requisition <ShieldCheck className="w-4.5 h-4.5" />
                </button>
              </div>

            </motion.div>
          )}

        </div>

        {/* RIGHT COLUMN: STICKY ORDER SUMMARY (Spans 4 columns) */}
        <div className="lg:col-span-4 mt-8 lg:mt-0">
          {orderSummaryPanel}
        </div>

      </div>

    </div>
  );
};
