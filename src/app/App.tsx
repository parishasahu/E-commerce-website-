import { useState } from 'react';
import { Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { AIPopupChat } from './components/AIPopupChat';
import { FloatingAITrigger } from './components/FloatingAITrigger';

import { Home } from './pages/Home';
import { SearchPage } from './pages/SearchPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';

export default function App() {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 dark:cinematic-bg">
      <Navigation onOpenAIChat={() => setIsAIChatOpen(true)} />
      
      <main className="pt-[72px]">
        <Routes>
          <Route path="/" element={<Home onOpenAIChat={() => setIsAIChatOpen(true)} />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
        </Routes>
      </main>

      <Footer />
      <AIPopupChat isOpen={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} />
      <FloatingAITrigger onClick={() => setIsAIChatOpen(true)} />
    </div>
  );
}