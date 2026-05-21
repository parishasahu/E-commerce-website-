import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { Heart, ShoppingBag, ChevronRight, Star, Truck, ShieldCheck, Plus, Minus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockProducts } from '../../lib/mockData';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { ProductCard } from '../components/ProductCard';
import { ProductReviews } from '../components/ProductReviews';

export function ProductDetailsPage() {
  const { id } = useParams();
  const product = mockProducts.find(p => p.id === id) || mockProducts[0]; // fallback
  
  const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping'>('details');
  const [quantity, setQuantity] = useState(1);
  
  const addItem = useCartStore(state => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  // Update selected image when product changes
  useEffect(() => {
    setSelectedImage(product.gallery[0]);
    window.scrollTo(0, 0);
  }, [product]);

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest mb-10">
        <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/search" className="hover:text-foreground transition-colors">{product.category}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground font-medium">{product.name}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 mb-24">
        {/* Gallery */}
        <div className="w-full lg:w-[60%] flex gap-6">
          <div className="hidden md:flex flex-col gap-4 w-24 flex-shrink-0">
            {product.gallery.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setSelectedImage(img)}
                className={`w-full aspect-[3/4] overflow-hidden border ${selectedImage === img ? 'border-foreground' : 'border-transparent'} hover:border-foreground/50 transition-colors bg-muted`}
              >
                <img src={img} alt={`${product.name} thumbnail`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 bg-muted relative group overflow-hidden cursor-crosshair aspect-[3/4]">
            <motion.img 
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-[1.5s] ease-out origin-center" 
            />
            {product.isNewArrival && (
              <div className="absolute top-4 left-4 bg-foreground text-background text-xs font-bold px-3 py-1.5 uppercase tracking-widest z-10">
                New Arrival
              </div>
            )}
            {discountPercentage > 0 && (
              <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1.5 uppercase tracking-widest z-10">
                -{discountPercentage}%
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-[40%] flex flex-col">
          <div className="sticky top-24">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-medium mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{product.name}</h1>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{product.brand}</p>
                <div className="flex items-center gap-1 text-foreground">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} strokeWidth={1} />
                  ))}
                  <span className="text-xs text-muted-foreground ml-2">({product.reviews} Reviews)</span>
                </div>
              </div>
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-2xl font-medium">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                )}
              </div>
            </div>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium uppercase tracking-wider">Size</span>
                <button className="text-xs text-muted-foreground hover:text-foreground underline transition-colors">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes?.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-12 border flex items-center justify-center text-sm transition-colors ${selectedSize === size ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-foreground/50'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-xs text-destructive mt-3 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Please select a size
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-border h-14">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 hover:bg-muted transition-colors h-full">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 hover:bg-muted transition-colors h-full">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={() => {
                  if (selectedSize) {
                    addItem(product);
                  }
                }}
                className={`flex-1 bg-foreground text-background h-14 font-bold uppercase tracking-widest text-sm transition-colors flex items-center justify-center gap-2 ${!selectedSize ? 'opacity-50 cursor-not-allowed' : 'hover:bg-foreground/90'}`}
              >
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
              <button 
                onClick={() => toggleWishlist(product)}
                className="w-14 h-14 border border-border flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Heart className="w-5 h-5" fill={inWishlist ? "currentColor" : "none"} strokeWidth={inWishlist ? 0 : 1.5} />
              </button>
            </div>

            <div className="space-y-4 mb-10 border-t border-border pt-8">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 mt-0.5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Standard Delivery</p>
                  <p className="text-xs text-muted-foreground mt-1">Free shipping on orders over ₹500. Estimated delivery in 3-5 business days.</p>
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="border-t border-border">
              <button onClick={() => setActiveTab(activeTab === 'details' ? 'shipping' : 'details')} className="w-full py-5 flex justify-between items-center text-sm font-medium uppercase tracking-wider">
                Product Details
                <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === 'details' ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {activeTab === 'details' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 space-y-6 text-sm text-muted-foreground leading-relaxed">
                      <p>{product.description}</p>
                      
                      <div>
                        <strong className="text-foreground block mb-2 font-medium">Material & Care</strong>
                        <p>{product.materialDetails}</p>
                        <p className="mt-2">{product.care}</p>
                      </div>

                      {product.modelInfo && (
                        <div>
                          <strong className="text-foreground block mb-2 font-medium">Size & Fit</strong>
                          <ul className="list-disc pl-4 space-y-1">
                            <li>Model is {product.modelInfo.height}</li>
                            <li>Model wears size {product.modelInfo.size}</li>
                            <li>{product.modelInfo.fit}</li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <ProductReviews />

      {/* Complete the Look Carousel */}
      <div className="border-t border-border pt-24 mb-24">
        <h2 className="text-2xl font-medium mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>Complete The Look</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {mockProducts.slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="border-t border-border pt-24">
        <div className="flex items-center gap-2 mb-10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-background bg-foreground px-3 py-1 shadow-[0_0_15px_rgba(17,17,17,0.1)] flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" /> AI Curated Pick
          </span>
        </div>
        <h2 className="text-2xl font-medium mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>You May Also Like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {mockProducts.slice(4, 8).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
