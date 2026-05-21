import { motion } from 'motion/react';
import { Gift, Sparkles, Truck, HeadphonesIcon } from 'lucide-react';

interface HeroProps {
  onOpenAIChat: () => void;
}

export function Hero({ onOpenAIChat }: HeroProps) {
  return (
    <div className="relative w-full flex flex-col">
      {/* Main Hero Section */}
      <div className="relative w-full h-[100vh] overflow-hidden flex items-center">
        {/* Full-width Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
            alt="Fall Winter 2026 Collection" 
            className="object-cover w-full h-full object-center"
          />
          {/* Subtle gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f4f3f0]/90 via-[#f4f3f0]/60 to-transparent"></div>
        </div>

        {/* Content Container */}
        <div className="relative w-full max-w-[1800px] mx-auto px-6 lg:px-12 h-full flex flex-col justify-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="max-w-2xl space-y-8 mt-16"
          >
            <div className="space-y-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#333333]">
                Fall | Winter 2026
              </p>
              <h1
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-6xl sm:text-7xl lg:text-[7rem] font-medium leading-[0.9] tracking-tighter text-[#111111]"
              >
                The New<br />
                Elegance
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#555555] max-w-md font-light leading-relaxed">
              Redefining luxury with curated editorials and intelligent style companionship.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 pt-4 items-center">
              <button className="w-full sm:w-auto flex items-center justify-center bg-[#111111] text-white px-8 py-4 text-[10px] font-medium uppercase tracking-[0.2em] hover:bg-[#333333] transition-colors">
                Explore Collection
              </button>
              <button
                onClick={onOpenAIChat}
                className="w-full sm:w-auto flex items-center justify-center bg-transparent text-[#111111] border border-[#111111] px-8 py-4 text-[10px] font-medium uppercase tracking-[0.2em] hover:bg-[#111111] hover:text-white transition-all"
              >
                Consult Stylist
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Feature Bar */}
      <div className="w-full bg-white border-b border-[#e5e0db] py-8">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <Gift className="w-5 h-5 text-[#888888]" strokeWidth={1} />
              <div>
                <h4 className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#111111] mb-1">Curated Editorials</h4>
                <p className="text-[10px] text-[#888888]">Handpicked styles</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Sparkles className="w-5 h-5 text-[#888888]" strokeWidth={1} />
              <div>
                <h4 className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#111111] mb-1">AI Style Assistant</h4>
                <p className="text-[10px] text-[#888888]">Personalized for you</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Truck className="w-5 h-5 text-[#888888]" strokeWidth={1} />
              <div>
                <h4 className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#111111] mb-1">Complimentary Shipping</h4>
                <p className="text-[10px] text-[#888888]">On orders above ₹10,000</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <HeadphonesIcon className="w-5 h-5 text-[#888888]" strokeWidth={1} />
              <div>
                <h4 className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#111111] mb-1">Style Assistant</h4>
                <p className="text-[10px] text-[#888888]">Style help, anytime</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
