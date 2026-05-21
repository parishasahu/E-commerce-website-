import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate, useLocation } from 'react-router';
import { useTheme } from 'next-themes';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';

interface NavigationProps {
  onOpenAIChat: () => void;
}

export function Navigation({ onOpenAIChat }: NavigationProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);
  
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/search') {
      setSearchQuery('');
    }
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-sm dark:glass py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex-1 flex items-center">
            <Link to="/" onClick={() => setSearchQuery('')} className="flex items-center">
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-3xl font-bold tracking-tight text-foreground"
              >
                AURA
              </span>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex flex-1 items-center justify-center gap-10">
            <button className="flex items-center gap-1 text-xs font-medium text-foreground hover:text-muted-foreground transition-colors">
              Women <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-1 text-xs font-medium text-foreground hover:text-muted-foreground transition-colors">
              Men <ChevronDown className="w-3 h-3" />
            </button>
            <button className="text-xs font-medium text-foreground hover:text-muted-foreground transition-colors">
              Kids
            </button>
            <button className="text-xs font-medium text-foreground hover:text-muted-foreground transition-colors">
              Beauty
            </button>
          </div>

          {/* Right: Icons & Style Assistant */}
          <div className="flex-1 flex items-center justify-end gap-6">
            <button
              onClick={onOpenAIChat}
              className="hidden xl:block text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground hover:text-muted-foreground transition-colors"
            >
              STYLE ASSISTANT
            </button>
            
            {/* Search Bar */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim().length > 0) {
                  navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
              className="hidden lg:flex items-center relative w-48 ml-4"
            >
               <button type="submit" className="absolute left-0" aria-label="Search">
                 <Search className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" strokeWidth={1.5} />
               </button>
               <input 
                 type="text" 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="Search..." 
                 className="w-full bg-transparent border-b border-border pl-6 pr-2 py-1 text-xs focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground text-foreground"
               />
            </form>
            
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="hover:text-muted-foreground transition-colors text-foreground"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" strokeWidth={1.2} /> : <Moon className="w-5 h-5" strokeWidth={1.2} />}
            </button>
            
            <Link to="/wishlist" className="hover:text-muted-foreground transition-colors hidden md:block text-foreground relative">
              <Heart className="w-5 h-5" strokeWidth={1.2} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 text-[9px] font-bold bg-foreground text-background w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            
            <Link to="/cart" className="hover:text-muted-foreground transition-colors text-foreground relative">
              <ShoppingBag className="w-5 h-5" strokeWidth={1.2} />
              <span className="absolute -top-1 -right-1 text-[9px] font-bold bg-foreground text-background w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
            
            <button
              className="lg:hidden hover:text-muted-foreground transition-colors text-foreground"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X className="w-6 h-6" strokeWidth={1.2} /> : <Menu className="w-6 h-6" strokeWidth={1.2} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-background border-b border-border"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <Link to="/search" onClick={() => setShowMobileMenu(false)} className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground">Search</Link>
              <Link to="/cart" onClick={() => setShowMobileMenu(false)} className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground">Cart ({cartCount})</Link>
              <Link to="/wishlist" onClick={() => setShowMobileMenu(false)} className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground">Wishlist ({wishlistCount})</Link>
              <div className="w-full h-[1px] bg-border my-4" />
              <button className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground">Women</button>
              <button className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground">Men</button>
              <button className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground">Kids</button>
              <button className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground">Beauty</button>
              <div className="w-full h-[1px] bg-border my-4" />
              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  onOpenAIChat();
                }}
                className="text-left text-sm font-medium uppercase tracking-[0.2em] text-foreground"
              >
                Style Assistant
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
