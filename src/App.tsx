import React from 'react';
import { AppProvider, useApp } from './AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { CollectionsScreen } from './components/CollectionsScreen';
import { ProductDetailsScreen } from './components/ProductDetailsScreen';
import { CartScreen } from './components/CartScreen';
import { CheckoutScreen } from './components/CheckoutScreen';

function LuxeAppInner() {
  const { page } = useApp();

  const renderActiveScreen = () => {
    switch (page) {
      case 'home':
        return <HomeScreen />;
      case 'collections':
        return <CollectionsScreen />;
      case 'details':
        return <ProductDetailsScreen />;
      case 'cart':
        return <CartScreen />;
      case 'shipping':
      case 'payment':
      case 'review':
      case 'success':
        return <CheckoutScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans transition-all duration-200">
      <Header />
      <main className="flex-grow flex flex-col">
        {renderActiveScreen()}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LuxeAppInner />
    </AppProvider>
  );
}
