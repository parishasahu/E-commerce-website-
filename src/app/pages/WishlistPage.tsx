import { Link } from 'react-router';
import { useWishlistStore } from '../../store/useWishlistStore';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { items } = useWishlistStore();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold mb-6">Your Wishlist is Empty</h1>
        <p className="text-muted-foreground mb-8">Save items you love to your wishlist and review them later.</p>
        <Link
          to="/search"
          className="inline-flex items-center justify-center bg-foreground text-background px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-foreground/90 transition-colors"
        >
          Discover Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-12">
      <div className="flex items-baseline justify-between mb-10 border-b border-border pb-6">
        <h1 className="text-3xl font-bold">Wishlist</h1>
        <span className="text-muted-foreground text-sm font-medium">{items.length} Items</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
