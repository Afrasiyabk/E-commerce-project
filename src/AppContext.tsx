import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, ShippingDetails, PaymentDetails } from './types';
import { products } from './data';

interface AppContextType {
  page: 'home' | 'collections' | 'details' | 'cart' | 'shipping' | 'payment' | 'review' | 'success';
  setPage: (page: 'home' | 'collections' | 'details' | 'cart' | 'shipping' | 'payment' | 'review' | 'success') => void;
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedColor?: string) => void;
  removeFromCart: (productId: string, selectedColor?: string) => void;
  clearCart: () => void;
  
  // Filters
  categories: string[];
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  ratingFilter: number;
  setRatingFilter: (rating: number) => void;
  inStockOnly: boolean;
  setInStockOnly: (inStock: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortOption: string;
  setSortOption: (option: string) => void;
  
  // Checkout Details
  shippingDetails: ShippingDetails;
  updateShippingDetails: (details: Partial<ShippingDetails>) => void;
  paymentDetails: PaymentDetails;
  updatePaymentDetails: (details: Partial<PaymentDetails>) => void;
  
  // Analytics/Alert
  newsletterEmail: string;
  setNewsletterEmail: (email: string) => void;
  
  // Helpful helpers
  getCartTotal: () => number;
  getCartCount: () => number;
  getCartSubtotal: () => number;
  getCartTax: () => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [page, setPageInternal] = useState<'home' | 'collections' | 'details' | 'cart' | 'shipping' | 'payment' | 'review' | 'success'>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('aura-anc-pro');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('luxe_cart');
    return saved ? JSON.parse(saved) : [
      {
        product: products.find(p => p.id === 'aura-anc-pro') || products[4],
        quantity: 1,
        selectedColor: 'Midnight Amber'
      },
      {
        product: products.find(p => p.id === 'chronos-apex') || products[8],
        quantity: 1,
        selectedColor: 'Midnight Obsidian'
      }
    ];
  });

  // Filters State
  const [categories, setCategories] = useState<string[]>(['Timepieces', 'Leather Goods', 'Fine Jewelry', 'Accessories', 'Fashion', 'Beauty']);
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 5000]);
  const [ratingFilter, setRatingFilter] = useState<number>(4);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('popular');

  // Shipping details State
  const [shippingDetails, setShippingDetails] = useState<ShippingDetails>({
    fullName: 'Alexander Sterling',
    email: 'alexander@meridian.com',
    addressLine1: '1900 Luxe Avenue',
    addressLine2: 'Penthouse 4B',
    city: 'Metropolis',
    state: 'NY',
    zipCode: '10001',
    deliveryMethodId: 'standard'
  });

  // Payment details State
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
    cardNumber: '4242 4242 4242 4242',
    expiry: '12/28',
    cvv: '123',
    nameOnCard: 'ALEXANDER STERLING',
    billingSameAsShipping: true
  });

  const [newsletterEmail, setNewsletterEmail] = useState<string>('');

  // Persist cart
  useEffect(() => {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
  }, [cart]);

  const setPage = (newPage: typeof page) => {
    setPageInternal(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, quantity: number = 1, selectedColor?: string) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );
      if (existingIdx > -1) {
        const item = prevCart[existingIdx];
        const newCart = [...prevCart];
        newCart[existingIdx] = { ...item, quantity: item.quantity + quantity };
        return newCart;
      }
      return [...prevCart, { product, quantity, selectedColor: selectedColor || product.colorOptions?.[0]?.name }];
    });
  };

  const updateQuantity = (productId: string, quantity: number, selectedColor?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedColor);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.selectedColor === selectedColor
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, selectedColor?: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedColor === selectedColor)
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateShippingDetails = (details: Partial<ShippingDetails>) => {
    setShippingDetails((prev) => ({ ...prev, ...details } as ShippingDetails));
  };

  const updatePaymentDetails = (details: Partial<PaymentDetails>) => {
    setPaymentDetails((prev) => ({ ...prev, ...details } as PaymentDetails));
  };

  // Cost calculators
  const getCartSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  const getShippingFee = () => {
    if (cart.length === 0) return 0;
    switch (shippingDetails.deliveryMethodId) {
      case 'express':
        return 15.00;
      case 'overnight':
        return 35.00;
      case 'standard':
      default:
        return 0; // standard delivery is free in mockup
    }
  };

  const getCartTax = () => {
    // 9% mock tax rate
    return getCartSubtotal() * 0.09;
  };

  const getCartTotal = () => {
    return getCartSubtotal() + getCartTax() + getShippingFee();
  };

  return (
    <AppContext.Provider
      value={{
        page,
        setPage,
        selectedProductId,
        setSelectedProductId,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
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
        setSortOption,
        shippingDetails,
        updateShippingDetails,
        paymentDetails,
        updatePaymentDetails,
        newsletterEmail,
        setNewsletterEmail,
        getCartTotal,
        getCartCount,
        getCartSubtotal,
        getCartTax
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
