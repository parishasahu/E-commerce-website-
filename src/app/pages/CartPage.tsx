import { Link } from 'react-router';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

export function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    getSubtotal,
    getShipping,
    getTaxes,
    getDiscount,
    getTotal,
    coupon,
    applyCoupon,
    removeCoupon,
  } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold mb-6">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Discover our latest collections and add items to your cart.</p>
        <Link
          to="/search"
          className="inline-flex items-center justify-center bg-foreground text-background px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-foreground/90 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
      <h1 className="text-3xl font-bold mb-10">Shopping Bag</h1>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Cart Items List */}
        <div className="flex-1 space-y-8">
          <div className="border-b border-border pb-4 hidden md:grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>

          {items.map((item) => (
            <div key={item.product.id} className="py-6 border-b border-border grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="col-span-1 md:col-span-6 flex gap-6 items-center">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-24 h-32 object-cover bg-muted"
                />
                <div>
                  <Link to={`/product/${item.product.id}`} className="font-semibold text-lg hover:text-muted-foreground transition-colors">
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">{item.product.brand}</p>
                  <p className="text-sm mt-2 text-muted-foreground">Color: {item.product.color}</p>
                </div>
              </div>

              <div className="col-span-1 md:col-span-3 flex justify-start md:justify-center items-center">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-3 hover:bg-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-3 hover:bg-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="ml-6 text-muted-foreground hover:text-destructive transition-colors md:hidden"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="col-span-1 md:col-span-3 flex justify-between md:justify-end items-center">
                <span className="font-semibold text-lg md:hidden">Total:</span>
                <div className="flex items-center gap-6">
                  <span className="font-semibold text-lg">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors hidden md:block"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-muted/30 p-8">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{getSubtotal().toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated Shipping</span>
                <span className="font-medium">{getShipping() === 0 ? 'Free' : `₹${getShipping().toFixed(2)}`}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated Taxes</span>
                <span className="font-medium">₹{getTaxes().toFixed(2)}</span>
              </div>

              {coupon && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({coupon})</span>
                  <span>-₹{getDiscount().toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-border pt-4 mb-8">
              <div className="flex justify-between">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-lg">₹{getTotal().toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Inclusive of all taxes</p>
            </div>

            <div className="mb-8">
              <label className="text-sm font-medium mb-2 block text-muted-foreground">Promo Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter LUXURY10"
                  className="flex-1 bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') applyCoupon(e.currentTarget.value);
                  }}
                />
                <button 
                  className="bg-foreground text-background px-6 py-3 text-sm font-medium hover:bg-foreground/90 transition-colors"
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    applyCoupon(input.value);
                  }}
                >
                  Apply
                </button>
              </div>
              {coupon && (
                <button onClick={removeCoupon} className="text-xs text-muted-foreground hover:text-foreground mt-2 underline">
                  Remove promo code
                </button>
              )}
            </div>

            <Link
              to="/checkout"
              className="w-full bg-foreground text-background py-4 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest hover:bg-foreground/90 transition-colors"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
