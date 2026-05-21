import { useState } from 'react';
import { Link } from 'react-router';
import { Check, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import confetti from 'canvas-confetti';

export function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { items, getSubtotal, getShipping, getTaxes, getDiscount, getTotal, clearCart } = useCartStore();

  const handlePlaceOrder = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#111111', '#888888', '#ffffff']
    });
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 text-center min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-8">
          <Check className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Order Confirmed</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Thank you for your purchase. Your order #AURA-{Math.floor(Math.random() * 100000)} has been placed successfully.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center bg-foreground text-background px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-foreground/90 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold mb-6">Your Cart is Empty</h1>
        <Link to="/search" className="inline-block bg-foreground text-background px-8 py-4 font-bold uppercase tracking-widest text-sm">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Left Side: Forms */}
        <div className="flex-1">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-border -z-10" />
            {['Shipping', 'Delivery', 'Payment', 'Review'].map((label, idx) => (
              <div key={label} className="flex flex-col items-center bg-background px-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-2 transition-colors ${
                  step > idx + 1 ? 'bg-foreground text-background' : step === idx + 1 ? 'border-2 border-foreground bg-background text-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {step > idx + 1 ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <span className={`text-xs font-medium uppercase tracking-wider ${step >= idx + 1 ? 'text-foreground' : 'text-muted-foreground'}`}>{label}</span>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className="grid grid-cols-2 gap-6">
                    <input type="text" placeholder="First Name *" required className="bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                    <input type="text" placeholder="Last Name *" required className="bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                  </div>
                  <input type="text" placeholder="Address Line 1 *" required className="w-full bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                  <input type="text" placeholder="Address Line 2 (Optional)" className="w-full bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                  <div className="grid grid-cols-3 gap-6">
                    <input type="text" placeholder="City *" required className="bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                    <input type="text" placeholder="State/Province *" required className="bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                    <input type="text" placeholder="ZIP / Postal Code *" required className="bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                  </div>
                  <input type="tel" placeholder="Phone Number *" required className="w-full bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                  <button type="submit" className="w-full bg-foreground text-background py-4 font-bold uppercase tracking-widest text-sm hover:bg-foreground/90 transition-colors">
                    Continue to Delivery
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold mb-6">Delivery Method</h2>
                <div className="space-y-4 mb-8">
                  <label className="flex items-center justify-between p-6 border border-foreground cursor-pointer bg-muted/20">
                    <div className="flex items-center gap-4">
                      <input type="radio" name="delivery" defaultChecked className="w-4 h-4 accent-foreground" />
                      <div>
                        <p className="font-semibold">Standard Delivery</p>
                        <p className="text-sm text-muted-foreground">3-5 Business Days</p>
                      </div>
                    </div>
                    <span className="font-semibold">Free</span>
                  </label>
                  <label className="flex items-center justify-between p-6 border border-border cursor-pointer hover:border-foreground/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <input type="radio" name="delivery" className="w-4 h-4 accent-foreground" />
                      <div>
                        <p className="font-semibold">Express Delivery</p>
                        <p className="text-sm text-muted-foreground">1-2 Business Days</p>
                      </div>
                    </div>
                    <span className="font-semibold">₹25.00</span>
                  </label>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="px-8 py-4 border border-border font-bold uppercase tracking-widest text-sm hover:bg-muted transition-colors">
                    Back
                  </button>
                  <button onClick={() => setStep(3)} className="flex-1 bg-foreground text-background py-4 font-bold uppercase tracking-widest text-sm hover:bg-foreground/90 transition-colors">
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold mb-6">Payment</h2>
                <div className="p-6 border border-border mb-8 space-y-6">
                  <label className="flex items-center gap-4 cursor-pointer">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4 accent-foreground" />
                    <span className="font-semibold">Credit Card</span>
                  </label>
                  <div className="pl-8 space-y-4">
                    <input type="text" placeholder="Card Number" className="w-full bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY" className="bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                      <input type="text" placeholder="CVC" className="bg-transparent border border-border px-4 py-3 focus:outline-none focus:border-foreground" />
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="px-8 py-4 border border-border font-bold uppercase tracking-widest text-sm hover:bg-muted transition-colors">
                    Back
                  </button>
                  <button onClick={() => setStep(4)} className="flex-1 bg-foreground text-background py-4 font-bold uppercase tracking-widest text-sm hover:bg-foreground/90 transition-colors">
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold mb-6">Review Your Order</h2>
                <div className="p-8 bg-muted/30 mb-8 border border-border">
                  <p className="text-sm text-muted-foreground mb-4">Please verify your items and order total on the right before placing your order. By placing your order, you agree to Aura's Terms of Service and Privacy Policy.</p>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <ShieldCheck className="w-5 h-5 text-green-600" /> SSL Secured Checkout
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(3)} className="px-8 py-4 border border-border font-bold uppercase tracking-widest text-sm hover:bg-muted transition-colors">
                    Back
                  </button>
                  <button onClick={handlePlaceOrder} className="flex-1 bg-foreground text-background py-4 font-bold uppercase tracking-widest text-sm hover:bg-foreground/90 transition-colors">
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Order Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-muted/30 p-8 sticky top-24">
            <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-4">
                  <img src={item.product.image} alt={item.product.name} className="w-16 h-20 object-cover bg-muted" />
                  <div className="flex-1 text-sm">
                    <p className="font-semibold truncate">{item.product.name}</p>
                    <p className="text-muted-foreground">Qty: {item.quantity}</p>
                    <p className="font-medium mt-1">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-8 pt-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{getSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">{getShipping() === 0 ? 'Free' : `₹${getShipping().toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Taxes</span>
                <span className="font-medium">₹{getTaxes().toFixed(2)}</span>
              </div>
              {getDiscount() > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount</span>
                  <span>-₹{getDiscount().toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between items-end">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl">₹{getTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
