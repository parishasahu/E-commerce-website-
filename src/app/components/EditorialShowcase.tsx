import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function EditorialShowcase() {
  return (
    <div className="py-32 bg-[#faf9f6]">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#888888] mb-4">
              Editorial
            </p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl lg:text-5xl font-medium tracking-tight text-[#111111]"
            >
              The Art of <span className="italic font-light">Subtlety</span>
            </h2>
          </div>
          <button className="group flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#111111] hover:text-[#555555] transition-colors border-b border-[#111111] pb-1 w-max">
            Read the Journal
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Large Feature */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="aspect-[4/5] bg-[#e5e0db] overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1550614000-4b95d466f272?q=80&w=2070&auto=format&fit=crop" 
                alt="Editorial Main" 
                className="object-cover w-full h-full scale-105 group-hover:scale-100 transition-transform duration-[2s] ease-out"
              />
            </div>
            <div className="max-w-md pl-4 lg:pl-12 border-l border-[#e5e0db]">
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl mb-3 text-[#111111]">
                Modern Tailoring
              </h3>
              <p className="text-[#555555] text-sm leading-relaxed font-light">
                Discover the new rules of suiting. Soft structures, premium Italian wools, and a relaxed approach to formalwear that transitions seamlessly from day to evening.
              </p>
            </div>
          </motion.div>

          {/* Right Stacked Features */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-12 lg:pt-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="aspect-square bg-[#f4f3f0] overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=1964&auto=format&fit=crop" 
                  alt="Accessories" 
                  className="object-cover w-full h-full scale-105 group-hover:scale-100 transition-transform duration-[2s] ease-out"
                />
              </div>
              <div>
                <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-[#111111] mb-2">
                  Object Focus
                </h4>
                <p className="text-[#555555] text-sm font-light">Sculptural accessories crafted for permanence.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 lg:ml-12"
            >
              <div className="aspect-[3/4] bg-[#e5e0db] overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2080&auto=format&fit=crop" 
                  alt="Footwear" 
                  className="object-cover w-full h-full scale-105 group-hover:scale-100 transition-transform duration-[2s] ease-out"
                />
              </div>
              <div>
                <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-[#111111] mb-2">
                  The Foundation
                </h4>
                <p className="text-[#555555] text-sm font-light">Footwear that grounds the modern wardrobe.</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
