import { useState } from 'react';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Product } from '../../lib/mockData';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id.toString());

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group relative cursor-pointer flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Link to={`/product/${product.id}`} className="absolute inset-0 z-10" />
        
        <motion.img
          initial={false}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          src={isHovered ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
          {product.isNewArrival && (
            <div className="bg-foreground text-background text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
              New
            </div>
          )}
          {discountPercentage > 0 && (
            <div className="bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
              -{discountPercentage}%
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 z-20 translate-x-0 lg:translate-x-2 lg:group-hover:translate-x-0">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product as any);
            }}
            className="p-2 bg-background/90 backdrop-blur dark:glass hover:bg-background transition-colors rounded-full text-foreground shadow-sm hover:scale-110 active:scale-95"
            aria-label="Toggle Wishlist"
          >
            <Heart className="w-4 h-4" fill={inWishlist ? "currentColor" : "none"} strokeWidth={inWishlist ? 0 : 1.5} />
          </button>
          
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Implement Quick View modal logic here in the future
            }}
            className="p-2 bg-background/90 backdrop-blur dark:glass hover:bg-background transition-colors rounded-full text-foreground shadow-sm hover:scale-110 active:scale-95"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-0 lg:translate-y-full lg:group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addItem(product as any);
            }}
            className="w-full bg-foreground text-background py-3 text-xs font-semibold uppercase tracking-wider hover:bg-foreground/90 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} /> Add to Bag
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-1 z-10 relative">
        <div className="flex justify-between items-start">
          <div className="flex-1 pr-4">
            <Link to={`/product/${product.id}`} className="hover:underline">
              <h3 className="text-sm font-medium text-foreground line-clamp-1">{product.name}</h3>
            </Link>
            <p className="text-xs text-muted-foreground mt-1">{product.brand}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">₹{product.price}</p>
            {product.originalPrice && (
              <p className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</p>
            )}
          </div>
        </div>
        
        {/* Ratings */}
        <div className="flex items-center gap-1 mt-2">
          <div className="flex text-foreground">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} 
                strokeWidth={1} 
              />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground font-medium ml-1">({product.reviews})</span>
        </div>
      </div>
    </div>
  );
}
