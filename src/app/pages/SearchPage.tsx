import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { mockProducts } from '../../lib/mockData';
import { ProductCard } from '../components/ProductCard';

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [sortBy, setSortBy] = useState('recommended');
  
  // Basic filtering based on search query
  const filteredProducts = useMemo(() => {
    let result = mockProducts;
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }
    
    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result = [...result].sort((a, b) => (a.isNewArrival === b.isNewArrival ? 0 : a.isNewArrival ? -1 : 1));
        break;
      default:
        break;
    }
    
    return result;
  }, [query, sortBy]);

  return (
    <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            {query ? `Search Results for "${query}"` : 'All Products'}
          </h1>
          <p className="text-muted-foreground text-sm">Showing {filteredProducts.length} results</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-sm font-medium hover:text-muted-foreground transition-colors md:hidden">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
          
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none font-medium focus:ring-0 cursor-pointer outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-12">
        {/* Sidebar Filters */}
        <div className="hidden md:block w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="font-semibold mb-4 uppercase tracking-wider text-sm">Categories</h3>
            <div className="space-y-3">
              {['Outerwear', 'Dresses', 'Knitwear', 'Tops', 'Bottoms', 'Shoes', 'Accessories'].map((cat) => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded-none border-border text-foreground focus:ring-foreground accent-foreground bg-transparent" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 uppercase tracking-wider text-sm">Brand</h3>
            <div className="space-y-3">
              {['Zara Studio', 'COS', 'Acne Studios', 'Farfetch Essentials', 'Myntra Luxe', 'Massimo Dutti'].map((brand) => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded-none border-border text-foreground focus:ring-foreground accent-foreground bg-transparent" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 uppercase tracking-wider text-sm">Price</h3>
            <div className="space-y-3">
              {['Under ₹100', '₹100 - ₹300', '₹300 - ₹500', 'Over ₹500'].map((price) => (
                <label key={price} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded-none border-border text-foreground focus:ring-foreground accent-foreground bg-transparent" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{price}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <h2 className="text-2xl font-semibold mb-4">No results found</h2>
              <p className="text-muted-foreground">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
