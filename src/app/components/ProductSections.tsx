import { motion } from 'motion/react';
import { mockProducts } from '../../lib/mockData';
import { ProductCard } from './ProductCard';
import { Sparkles } from 'lucide-react';

export function ProductSections() {
  const trendingProducts = mockProducts.slice(0, 4);
  const beautyProducts = mockProducts.slice(4, 8);

  return (
    <div className="py-24 bg-background">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12 space-y-32">
        
        {/* Arrivals */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl lg:text-5xl font-medium tracking-tight text-foreground"
            >
              New <span className="italic font-light">Arrivals</span>
            </h2>
            <button className="hidden md:block text-[10px] font-medium uppercase tracking-[0.3em] text-foreground hover:text-muted-foreground transition-colors border-b border-foreground pb-1">
              View All Series
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* AI Recommendation Section */}
        <div className="my-32 bg-[#111111] text-white py-24">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
              <div className="max-w-xl">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#888888] mb-4">Curated For You</p>
                <h2 className="text-3xl md:text-5xl font-medium mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  AI Curated <span className="italic font-light">Selections</span>
                </h2>
                <p className="text-[#cccccc] text-sm md:text-base font-light leading-relaxed">
                  A highly considered curation of pieces selected by our intelligent styling service, tailored specifically to your aesthetic inclinations and previous acquisitions.
                </p>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {mockProducts.slice(0, 3).map(
                  (product) => (
                    <ProductCard key={product.id} product={product} />
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Objects & Grooming */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl lg:text-5xl font-medium tracking-tight text-foreground"
            >
              Objects <span className="italic font-light">& Grooming</span>
            </h2>
            <button className="hidden md:block text-[10px] font-medium uppercase tracking-[0.3em] text-foreground hover:text-muted-foreground transition-colors border-b border-foreground pb-1">
              Explore Range
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {beautyProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
