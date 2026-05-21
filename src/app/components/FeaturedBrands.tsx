import { motion } from 'motion/react';

export function FeaturedBrands() {
  const brands = [
    'CHANEL', 'GUCCI', 'PRADA', 'DIOR', 
    'VERSACE', 'BURBERRY', 'HERMÈS', 'BALENCIAGA'
  ];

  return (
    <div className="py-24 bg-white border-b border-[#e5e0db] overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#888888]">
            Curated Boutiques
          </p>
        </motion.div>

        {/* Scrolling Brands */}
        <div className="relative">
          <div className="flex gap-24 animate-scroll items-center h-20">
            {[...brands, ...brands, ...brands].map((brand, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % brands.length) * 0.05 }}
                className="flex-shrink-0 cursor-pointer"
              >
                <span
                  className="text-2xl text-[#111111] opacity-40 hover:opacity-100 transition-opacity duration-500"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {brand}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
          width: max-content;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
