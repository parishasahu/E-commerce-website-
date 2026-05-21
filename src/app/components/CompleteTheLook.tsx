import { motion } from 'motion/react';
import { Plus, ArrowRight, Sparkles, Heart, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';

export function CompleteTheLook() {
  const outfitItems = [
    {
      id: 1,
      name: 'Structured Blazer',
      price: 890,
      category: 'Outerwear',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Wide-Leg Trouser',
      price: 450,
      category: 'Bottoms',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Sculptural Tote',
      price: 1250,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1915&auto=format&fit=crop',
    },
    {
      id: 4,
      name: 'Leather Mule',
      price: 680,
      category: 'Footwear',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2080&auto=format&fit=crop',
    },
  ];

  const occasions = [
    { name: 'Evening', selected: true },
    { name: 'Professional', selected: false },
    { name: 'Casual', selected: false },
    { name: 'Travel', selected: false },
  ];

  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  return (
    <div className="py-32 bg-white border-t border-[#e5e0db]">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#888888] mb-6">
            The Ensemble
          </p>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl lg:text-5xl font-medium mb-12 tracking-tight text-[#111111]"
          >
            Curated <span className="italic font-light">Proportions</span>
          </h2>

          {/* Occasion Selector */}
          <div className="flex justify-center gap-6">
            {occasions.map((occasion, idx) => (
              <button
                key={idx}
                className={`text-[11px] font-medium uppercase tracking-[0.2em] transition-all pb-1 border-b ${
                  occasion.selected
                    ? 'text-[#111111] border-[#111111]'
                    : 'text-[#888888] border-transparent hover:text-[#111111]'
                }`}
              >
                {occasion.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Outfit Builder */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Outfit Items */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8 relative">
            {outfitItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative group cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative aspect-[3/4] bg-[#f4f3f0] mb-4 overflow-hidden group">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                  
                  {/* Actions */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 z-20 translate-x-0 lg:translate-x-2 lg:group-hover:translate-x-0">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(item as any);
                      }}
                      className="p-2 bg-white/90 backdrop-blur hover:bg-white transition-colors rounded-full text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.1)] hover:scale-110 active:scale-95"
                      aria-label="Toggle Wishlist"
                    >
                      <Heart className="w-4 h-4" fill={isInWishlist(item.id.toString()) ? "currentColor" : "none"} strokeWidth={isInWishlist(item.id.toString()) ? 0 : 1.5} />
                    </button>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-4 translate-y-0 lg:translate-y-full lg:group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addItem(item as any);
                      }}
                      className="w-full bg-[#111111] text-white py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#333333] transition-colors flex items-center justify-center gap-2 shadow-lg"
                    >
                      <ShoppingBag className="w-4 h-4" strokeWidth={1.5} /> Add to Bag
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="text-center">
                  <p className="text-[9px] text-[#888888] uppercase tracking-[0.2em] mb-2">{item.category}</p>
                  <h4 className="font-medium mb-1 text-xs text-[#111111]">{item.name}</h4>
                  <p className="text-xs text-[#555555]">₹{item.price}</p>
                </div>

                {/* Plus Icon Removed */}
              </motion.div>
            ))}
          </div>

          {/* Total & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 bg-[#f4f3f0] p-10 h-full flex flex-col justify-center"
          >
            <div className="mb-10 text-center">
              <div className="flex justify-center items-center gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-[#111111] px-3 py-1 shadow-[0_0_15px_rgba(17,17,17,0.1)] hover:shadow-[0_0_20px_rgba(17,17,17,0.3)] transition-shadow cursor-default flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> AI Curated Pick
                </span>
              </div>
              <h3 className="text-3xl font-medium text-[#111111] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                ₹3,270
              </h3>
              <p className="text-[#555555] text-xs">Complimentary Shipping</p>
            </div>

            <div className="space-y-4 mb-10 text-center">
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#555555]">
                Curated by Style Assistant
              </p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#555555]">
                Evening Specifications
              </p>
            </div>

            <button className="w-full py-4 bg-[#111111] text-white text-[10px] font-medium uppercase tracking-[0.2em] hover:bg-[#333333] transition-colors flex items-center justify-center gap-3">
              Add Ensemble
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button className="w-full mt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#555555] hover:text-[#111111] transition-colors border-b border-transparent hover:border-[#111111] pb-1">
              Request Alternative
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
